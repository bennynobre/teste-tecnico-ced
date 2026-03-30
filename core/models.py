from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.validators import MinValueValidator, MaxValueValidator

class Turma(models.Model):
    nome = models.CharField(max_length=100)

    def __str__(self):
        return self.nome

class Usuario(AbstractUser):
    email = models.EmailField(unique=True)
    
    TIPO_CHOICES = (
        ('PROFESSOR', 'Professor'),
        ('ALUNO', 'Aluno'),
    )
    tipo = models.CharField(max_length=10, choices=TIPO_CHOICES)
    turma = models.ForeignKey(Turma, on_delete=models.SET_NULL, null=True, blank=True, related_name='alunos')

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return f"{self.email} - {self.tipo}"

class Atividade(models.Model):
    titulo = models.CharField(max_length=200)
    descricao = models.TextField()
    data_entrega = models.DateTimeField()
    turma = models.ForeignKey(Turma, on_delete=models.CASCADE, related_name='atividades')
    professor = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name='atividades_criadas')

    def __str__(self):
        return self.titulo

class Resposta(models.Model):
    atividade = models.ForeignKey(Atividade, on_delete=models.CASCADE, related_name='respostas')
    aluno = models.ForeignKey(Usuario, on_delete=models.CASCADE, related_name='respostas_enviadas')
    texto_resposta = models.TextField()

    arquivo_anexo = models.FileField(upload_to='anexos/', null=True, blank=True)
    nota = models.FloatField(
        validators=[MinValueValidator(0.0), MaxValueValidator(10.0)], 
        null=True, 
        blank=True
    )
    feedback = models.TextField(null=True, blank=True)

    class Meta:
        unique_together = ('atividade', 'aluno')

    def __str__(self):
        return f"Resposta de {self.aluno.username} para {self.atividade.titulo}"