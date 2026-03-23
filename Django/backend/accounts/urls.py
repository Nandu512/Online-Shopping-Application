from django.urls import include, path
from .views import ForgotPasswordView, LoginView, RegisterView

urlpatterns = [
    path('register/', RegisterView.as_view()),
    path('login/', LoginView.as_view()), 
    path('forgot-password/', ForgotPasswordView.as_view()), # You should replace this with a proper LoginView
     

]