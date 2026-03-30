from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework_simplejwt.views import TokenObtainPairView
from django.utils import timezone

from .models import Atividade, Resposta, Usuario

from .serializers import AtividadeSerializer, RespostaSerializer, CorrecaoSerializer, CustomTokenObtainPairSerializer, RegistroSerializer


class IsProfessor(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.tipo == 'PROFESSOR')

class IsAluno(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.tipo == 'ALUNO')



class MeAtividadesView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        usuario = request.user
        if usuario.tipo == 'ALUNO':
            if not usuario.turma:
                return Response([])
            atividades = Atividade.objects.filter(turma=usuario.turma)
        else:
            atividades = Atividade.objects.filter(professor=usuario)
        
        serializer = AtividadeSerializer(atividades, many=True)
        return Response(serializer.data)

class AtividadeCreateView(generics.CreateAPIView):
    queryset = Atividade.objects.all()
    serializer_class = AtividadeSerializer
    permission_classes = [IsProfessor]

    def perform_create(self, serializer):
        serializer.save(professor=self.request.user)

class RespostaCreateView(generics.CreateAPIView):
    queryset = Resposta.objects.all()
    serializer_class = RespostaSerializer
    permission_classes = [IsAluno]

    def perform_create(self, serializer):
        atividade = serializer.validated_data['atividade']
        aluno = self.request.user
        
        if atividade.turma != aluno.turma:
            raise PermissionDenied("Você não pertence à turma desta atividade.")
        
        if Resposta.objects.filter(atividade=atividade, aluno=aluno).exists():
            raise ValidationError("Você já enviou uma resposta para esta atividade.")

        serializer.save(aluno=aluno)

class MeRespostasView(generics.ListAPIView):
    serializer_class = RespostaSerializer
    permission_classes = [IsAluno]

    def get_queryset(self):
        return Resposta.objects.filter(aluno=self.request.user).select_related('atividade')

class AtividadeRespostasView(generics.ListAPIView):
    serializer_class = RespostaSerializer
    permission_classes = [IsProfessor]

    def get_queryset(self):
        atividade_id = self.kwargs['id']
        return Resposta.objects.filter(
            atividade_id=atividade_id, 
            atividade__professor=self.request.user
        ).select_related('aluno')

class RespostaUpdateView(generics.UpdateAPIView):
    queryset = Resposta.objects.all()
    lookup_field = 'id'
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.request.user.tipo == 'PROFESSOR':
            return CorrecaoSerializer
        return RespostaSerializer

    def perform_update(self, serializer):
        resposta = self.get_object()
        usuario = self.request.user

        if usuario.tipo == 'ALUNO':
            if timezone.now() > resposta.atividade.data_entrega:
                raise PermissionDenied("O prazo de entrega já encerrou. Não é possível alterar.")
            if resposta.aluno != usuario:
                raise PermissionDenied("Você só pode editar suas próprias respostas.")
            serializer.save()
        
        elif usuario.tipo == 'PROFESSOR':
            if resposta.atividade.professor != usuario:
                raise PermissionDenied("Você só pode corrigir atividades que você criou.")
            if 'nota' not in self.request.data:
                raise ValidationError({"nota": "A nota é obrigatória na correção."})
            serializer.save()

class AtividadeDetailView(generics.DestroyAPIView):
    serializer_class = AtividadeSerializer
    permission_classes = [IsProfessor]
    lookup_field = 'id'

    def get_queryset(self):
        return Atividade.objects.filter(professor=self.request.user)


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


class RegistroView(generics.CreateAPIView):
    queryset = Usuario.objects.all()
    serializer_class = RegistroSerializer
    permission_classes = [permissions.AllowAny] 
