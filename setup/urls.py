from django.contrib import admin
from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView
from core import views

from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    
    path('auth/login', views.CustomTokenObtainPairView.as_view(), name='login'),
    path('auth/register', views.RegistroView.as_view(), name='register'),
    
    
    path('me/atividades', views.MeAtividadesView.as_view(), name='me-atividades'),
    path('atividades', views.AtividadeCreateView.as_view(), name='criar-atividade'),
    path('atividades/<int:id>/', views.AtividadeDetailView.as_view(), name='deletar-atividade'),
    
    path('respostas', views.RespostaCreateView.as_view(), name='enviar-resposta'),
    path('me/respostas', views.MeRespostasView.as_view(), name='me-respostas'),
    
    path('atividades/<int:id>/respostas/', views.AtividadeRespostasView.as_view(), name='listar-respostas-atividade'),
    path('respostas/<int:id>/', views.RespostaUpdateView.as_view(), name='editar-ou-corrigir-resposta'),
    
    
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)