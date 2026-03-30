from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.db.models import Avg
from .models import Atividade, Resposta, Usuario

class AtividadeSerializer(serializers.ModelSerializer):
    total_respostas = serializers.SerializerMethodField()
    media_notas = serializers.SerializerMethodField()
    total_alunos = serializers.SerializerMethodField()

    class Meta:
        model = Atividade
        fields = '__all__'
        read_only_fields = ['professor'] 
    def get_total_respostas(self, obj):
        return obj.respostas.count()

    def get_media_notas(self, obj):
        media = obj.respostas.filter(nota__isnull=False).aggregate(Avg('nota'))['nota__avg']
        return round(media, 1) if media else None

    def get_total_alunos(self, obj):
        if obj.turma:
            return obj.turma.alunos.filter(tipo='ALUNO').count()
        return 0

class RespostaSerializer(serializers.ModelSerializer):
    aluno_nome = serializers.CharField(source='aluno.username', read_only=True)

    class Meta:
        model = Resposta
        fields = ['id', 'atividade', 'aluno', 'aluno_nome', 'texto_resposta', 'arquivo_anexo', 'nota', 'feedback']
        
        read_only_fields = ['aluno', 'nota', 'feedback']

class CorrecaoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resposta
        fields = ['nota', 'feedback']

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        token['tipo'] = user.tipo
        token['username'] = user.username

        return token



class RegistroSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = Usuario
        fields = ['email', 'username', 'password', 'tipo', 'turma']

    def create(self, validated_data):
        user = Usuario.objects.create_user(
            email=validated_data['email'],       
            username=validated_data['username'], 
            password=validated_data['password'],
            tipo=validated_data['tipo'],
            turma=validated_data.get('turma')
        )
        return user
