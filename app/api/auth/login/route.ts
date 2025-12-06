import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Simulação de autenticação - aceita qualquer credencial
    if (email && password) {
      const authToken = 'fixed-auth-token-12345';
      
      const cookieStore = await cookies();
      
      // Define o cookie com o token de autenticação
      cookieStore.set('auth-token', authToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 dias
        path: '/',
      });

      return NextResponse.json(
        { 
          success: true, 
          message: 'Login realizado com sucesso',
          user: { email }
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Email e senha são obrigatórios' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Erro no login:', error);
    return NextResponse.json(
      { success: false, message: 'Erro ao processar login' },
      { status: 500 }
    );
  }
}
