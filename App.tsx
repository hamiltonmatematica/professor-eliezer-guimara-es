
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  BookOpen, 
  PenTool, 
  Calendar, 
  Video, 
  FileText, 
  Users, 
  Star, 
  Rocket, 
  Clock, 
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <div className="flex items-center">
          <span className="text-2xl font-extrabold text-[#0ea5e9]">
            ELIEZER<span className="text-[#a3e635]">GUIMARÃES</span>
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#cursos" className="text-gray-600 hover:text-[#0ea5e9] font-medium transition-colors">Cursos</a>
          <a href="#mentoria" className="text-gray-600 hover:text-[#0ea5e9] font-medium transition-colors">Mentoria</a>
          <a href="#sobre" className="text-gray-600 hover:text-[#0ea5e9] font-medium transition-colors">Sobre</a>
          <button className="bg-[#0ea5e9] text-white px-6 py-2 rounded-full font-bold hover:bg-[#0284c7] transition-all transform hover:scale-105">
            Quero Começar
          </button>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-white to-blue-50 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="w-full md:w-1/2 space-y-8 animate-fadeIn">
          <div className="inline-flex items-center gap-2 bg-[#a3e635]/20 text-[#65a30d] px-4 py-1.5 rounded-full font-bold text-sm">
            <Star size={16} fill="currentColor" />
            <span>MÉTODO EXCLUSIVO</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Domine o <span className="text-[#0ea5e9]">Português</span> e vença na <span className="text-[#a3e635]">Redação</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
            Aprenda com quem entende de aprovação. O Professor Eliezer Guimarães traz uma didática prática e focada no resultado que você precisa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#0ea5e9] text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg hover:shadow-xl hover:bg-[#0284c7] transition-all flex items-center justify-center gap-2">
              Ver Mentoria <ArrowRight size={20} />
            </button>
            <button className="bg-white text-[#0ea5e9] border-2 border-[#0ea5e9] px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-50 transition-all">
              Conhecer Cursos
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative">
          <div className="relative z-10 animate-float">
             {/* Character representation based on the prompt's cartoon imagery */}
            <div className="bg-[#a3e635] w-64 h-64 md:w-80 md:h-80 rounded-full absolute -top-10 -right-10 opacity-20 blur-3xl"></div>
            <img 
              src="https://raw.githubusercontent.com/Stack-Auth/stack-auth/main/docs/static/img/stack-logo.svg" 
              alt="Mascote Eliezer" 
              className="hidden" // Just a placeholder for the actual image
            />
            {/* Visual simulation of the chalkboard and cartoon mascot style from the images */}
            <div className="bg-[#1a1a1a] p-8 rounded-3xl shadow-2xl border-4 border-[#0ea5e9] relative">
              <div className="absolute -top-6 -left-6 bg-[#a3e635] text-black px-4 py-2 rounded-lg font-bold transform -rotate-3 text-lg">
                APRENDIZADO COM RESULTADO!
              </div>
              <div className="chalkboard-bg h-64 md:h-96 rounded-xl flex flex-col items-center justify-center text-white p-4">
                <span className="text-4xl md:text-5xl font-teacher text-[#a3e635] mb-4">Aprenda com</span>
                <span className="text-6xl md:text-8xl font-black text-[#0ea5e9] uppercase tracking-tighter">ELIEZER</span>
                <div className="mt-8 flex gap-4">
                  <div className="bg-[#0ea5e9] h-2 w-12 rounded-full"></div>
                  <div className="bg-[#a3e635] h-2 w-12 rounded-full"></div>
                  <div className="bg-[#0ea5e9] h-2 w-12 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CourseCard = ({ title, status, date, icon: Icon, color }: any) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 transition-all group flex flex-col h-full">
    <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center ${color} bg-opacity-10 text-opacity-100 transition-colors`}>
      <Icon size={28} className={color.replace('bg-', 'text-')} />
    </div>
    <h3 className="text-xl font-bold mb-2 group-hover:text-[#0ea5e9] transition-colors">{title}</h3>
    {date && (
      <p className="text-[#0ea5e9] font-bold text-sm mb-3">Lançamento: {date}</p>
    )}
    <div className="mt-auto">
      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${status === 'Em construção' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
        {status}
      </span>
    </div>
  </div>
);

const Courses = () => (
  <section id="cursos" className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold mb-4">Pacotes de Resolução de Provas</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Material focado na prática real das bancas mais exigentes do país.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <CourseCard 
          title="AOCP / 20 Provas" 
          status="Lançamento em breve" 
          date="05 de Janeiro de 2026"
          icon={Rocket}
          color="bg-[#0ea5e9]"
        />
        <CourseCard title="CEBRASPE" status="Em construção" icon={FileText} color="bg-gray-200" />
        <CourseCard title="CONSULPLAN" status="Em construção" icon={FileText} color="bg-gray-200" />
        <CourseCard title="COTEC" status="Em construção" icon={FileText} color="bg-gray-200" />
        <CourseCard title="FCC" status="Em construção" icon={FileText} color="bg-gray-200" />
      </div>

      <div className="mt-20">
        <h3 className="text-3xl font-extrabold mb-10 text-center">Gramática Completa</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-[#0ea5e9] p-1 rounded-2xl">
            <div className="bg-white p-8 rounded-[15px] h-full">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-2xl font-bold">Nível Básico</h4>
                <span className="bg-[#0ea5e9]/10 text-[#0ea5e9] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Breve</span>
              </div>
              <p className="text-gray-600 mb-6">A base sólida que você precisa para nunca mais errar o essencial.</p>
              <div className="flex items-center gap-2 text-gray-400 font-bold">
                <Clock size={18} /> <span>Em Construção</span>
              </div>
            </div>
          </div>
          <div className="bg-[#a3e635] p-1 rounded-2xl">
            <div className="bg-white p-8 rounded-[15px] h-full">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-2xl font-bold">Nível Avançado</h4>
                <span className="bg-[#a3e635]/10 text-[#65a30d] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Breve</span>
              </div>
              <p className="text-gray-600 mb-6">Técnicas aprofundadas para gabaritar provas de alto nível.</p>
              <div className="flex items-center gap-2 text-gray-400 font-bold">
                <Clock size={18} /> <span>Em Construção</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Mentorship = () => (
  <section id="mentoria" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gray-900 rounded-[3rem] p-8 md:p-16 overflow-hidden relative shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0ea5e9] opacity-10 blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#a3e635] opacity-10 blur-[100px]"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-[#a3e635] font-bold text-lg mb-4">MENTORIA EXCLUSIVA</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8 leading-tight">
              Transforme sua <span className="text-[#a3e635]">Redação</span> com acompanhamento individual.
            </h2>
            
            <ul className="space-y-6">
              {[
                "Aula particular via Google Meet (semanal)",
                "Correção de texto 100% personalizada",
                "Plataforma de redação com +50 temas",
                "Assistência para qualquer processo seletivo ou concurso",
                "Suporte exclusivo com videoaulas e e-books"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 text-gray-300">
                  <div className="mt-1 bg-[#a3e635] rounded-full p-1 text-black">
                    <CheckCircle2 size={18} />
                  </div>
                  <span className="text-lg font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Planos Disponíveis</h3>
            
            <div className="space-y-6">
              <div className="p-6 rounded-2xl border-2 border-gray-100 hover:border-[#0ea5e9] transition-all cursor-pointer group">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-gray-500 uppercase text-sm tracking-wider">Mensal</span>
                  <span className="bg-blue-100 text-[#0ea5e9] px-3 py-1 rounded-full text-xs font-black">POPULAR</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-gray-900">R$ 400</span>
                  <span className="text-gray-500 font-medium">/mês</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl border-2 border-[#a3e635] bg-green-50/50 hover:bg-green-50 transition-all cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-[#a3e635] text-black px-4 py-1 text-xs font-black rounded-bl-xl uppercase">Melhor Valor</div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-gray-500 uppercase text-sm tracking-wider">Plano 10 Meses</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-gray-900">10x R$ 360</span>
                </div>
                <p className="text-gray-600 mt-2 font-medium">Fevereiro a Novembro</p>
                <p className="text-[#65a30d] font-bold text-sm mt-1">Economia de R$ 400!</p>
              </div>

              <button className="w-full bg-[#0ea5e9] text-white py-5 rounded-2xl text-xl font-black shadow-lg hover:shadow-xl hover:bg-[#0284c7] transition-all transform hover:-translate-y-1">
                GARANTIR MINHA VAGA
              </button>
              
              <p className="text-center text-gray-400 text-sm flex items-center justify-center gap-2">
                <ShieldCheck size={16} /> Vagas limitadas para acompanhamento individual
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="sobre" className="py-24 bg-gray-50 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/3 relative">
           {/* Visual mock of the chalkboard mascot image from prompt */}
          <div className="aspect-square bg-[#1a1a1a] rounded-[2rem] shadow-2xl relative overflow-hidden flex items-center justify-center border-8 border-white p-8">
            <div className="text-center">
              <span className="block text-4xl font-teacher text-[#a3e635]">Prof.</span>
              <span className="block text-5xl font-black text-[#0ea5e9]">ELIEZER</span>
            </div>
            {/* The cartoon figure would go here */}
          </div>
          <div className="absolute -bottom-6 -right-6 bg-[#a3e635] p-6 rounded-2xl shadow-xl">
             <div className="text-3xl font-black">+15</div>
             <div className="text-xs font-bold uppercase">Anos de Experiência</div>
          </div>
        </div>
        
        <div className="w-full md:w-2/3 space-y-8">
          <h2 className="text-4xl font-extrabold text-gray-900">Quem é o Professor <span className="text-[#0ea5e9]">Eliezer Guimarães</span>?</h2>
          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              Especialista em Língua Portuguesa, Redação e Literatura, o Professor Eliezer dedica sua carreira a simplificar o complexo. Com um método visual e prático, ele transforma a dificuldade de interpretar textos e escrever redações nota máxima em um processo natural.
            </p>
            <p>
              Sua didática é reconhecida pelo "Aprendizado com Resultado", onde o foco não é apenas decorar regras, mas entender a lógica por trás de cada banca examinadora, seja AOCP, CEBRASPE ou FCC.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
               <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <BookOpen className="text-[#0ea5e9]" />
                  <span className="font-bold">Especialista em Concursos</span>
               </div>
               <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm">
                  <PenTool className="text-[#a3e635]" />
                  <span className="font-bold">Mentor de Redação Individual</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
        <div className="max-w-xs">
          <span className="text-2xl font-extrabold text-[#0ea5e9]">
            ELIEZER<span className="text-[#a3e635]">GUIMARÃES</span>
          </span>
          <p className="text-gray-500 mt-4 leading-relaxed">
            Sua aprovação começa aqui. Preparação de alto nível em Português e Redação para os principais concursos do país.
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Links</h4>
            <ul className="space-y-4 text-gray-500 font-medium">
              <li><a href="#" className="hover:text-[#0ea5e9] transition-colors">Início</a></li>
              <li><a href="#cursos" className="hover:text-[#0ea5e9] transition-colors">Cursos</a></li>
              <li><a href="#mentoria" className="hover:text-[#0ea5e9] transition-colors">Mentoria</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Social</h4>
            <ul className="space-y-4 text-gray-500 font-medium">
              <li><a href="#" className="hover:text-[#0ea5e9] transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-[#0ea5e9] transition-colors">YouTube</a></li>
              <li><a href="#" className="hover:text-[#0ea5e9] transition-colors">WhatsApp</a></li>
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-bold text-gray-900 mb-6">Contato</h4>
            <button className="flex items-center gap-2 bg-[#a3e635] text-black px-4 py-2 rounded-lg font-bold hover:bg-[#8fd32e] transition-colors">
              <MessageCircle size={20} /> Falar com Suporte
            </button>
          </div>
        </div>
      </div>
      
      <div className="pt-8 border-t border-gray-100 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Professor Eliezer Guimarães. Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Courses />
        <Mentorship />
        <About />
      </main>
      <Footer />
      
      {/* Floating Action Button for Mobile */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <button className="bg-[#a3e635] text-black p-4 rounded-full shadow-2xl animate-bounce">
          <MessageCircle size={32} />
        </button>
      </div>
    </div>
  );
}
