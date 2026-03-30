from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Usuario, Turma, Atividade, Resposta

admin.site.register(Usuario, UserAdmin)
admin.site.register(Turma)
admin.site.register(Atividade)
admin.site.register(Resposta)