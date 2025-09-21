import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Wrench, 
  Car, 
  Truck, 
  Shield, 
  Star, 
  Phone, 
  MapPin, 
  Clock,
  CheckCircle,
  Zap,
  Settings,
  Award
} from 'lucide-react'
import oficinaImage from './assets/oficina-interior.jpg'
import './App.css'

function App() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Reparos Simples",
      description: "Manutenção preventiva, troca de óleo, filtros e revisões gerais"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Injeção Eletrônica",
      description: "Diagnóstico e reparo de sistemas eletrônicos automotivos"
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Motor",
      description: "Cabeçote, correias e manutenção completa do motor"
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Elétrica Automotiva",
      description: "Alternador, motor de arranque, bateria e chicote"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Suspensão",
      description: "Amortecedores, molas e sistema de suspensão completo"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Freios",
      description: "Sistema de freios, pastilhas, discos e fluidos"
    }
  ]

  const vehicles = [
    { type: "Carros", icon: <Car className="w-6 h-6" /> },
    { type: "Caminhonetes", icon: <Truck className="w-6 h-6" /> },
    { type: "SUVs", icon: <Car className="w-6 h-6" /> },
    { type: "Utilitários", icon: <Truck className="w-6 h-6" /> }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Wrench className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">AutoReparo</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#servicos" className="text-gray-700 hover:text-blue-600 transition-colors">Serviços</a>
              <a href="#avaliacoes" className="text-gray-700 hover:text-blue-600 transition-colors">Avaliações</a>
              <a href="#contato" className="text-gray-700 hover:text-blue-600 transition-colors">Contato</a>
            </nav>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Phone className="w-4 h-4 mr-2" />
              Ligar Agora
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">
                <Award className="w-4 h-4 mr-1" />
                Oficina Especializada
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Site da sua Oficina
                <span className="text-blue-600 block">Automotiva </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Serviços completos de manutenção e reparo para carros e caminhonetes. 
                Desde reparos simples até sistemas avançados de injeção eletrônica.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Phone className="w-5 h-5 mr-2" />
                  Agendar Serviço
                </Button>
                <Button size="lg" variant="outline">
                  <MapPin className="w-5 h-5 mr-2" />
                  Ver Localização
                </Button>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  Seg-Sex: 8h-18h
                </div>
                <div className="flex items-center">
                  <Shield className="w-4 h-4 mr-1" />
                  Garantia nos Serviços
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <img 
                  src={oficinaImage} 
                  alt="Interior da oficina mecânica"
                  className="w-full h-80 object-cover rounded-xl mb-6"
                />
                <Card className="absolute -bottom-4 -right-4 bg-white shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex">
                        {[...Array(1)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="font-bold text-lg">4.9/5</span>
                    </div>
                    <p className="text-sm text-gray-600">Avaliações de clientes</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">
              Nossos Serviços
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Reparos Completos para Seu Veículo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos uma ampla gama de serviços especializados para manter seu veículo 
              funcionando perfeitamente, com garantia e qualidade profissional.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card 
                key={index}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  activeService === index ? 'ring-2 ring-blue-500 shadow-lg' : ''
                }`}
                onClick={() => setActiveService(index)}
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Vehicle Types */}
          <div className="bg-slate-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-center mb-8">Atendemos Todos os Tipos de Veículos</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {vehicles.map((vehicle, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                    {vehicle.icon}
                  </div>
                  <p className="font-medium text-gray-700">{vehicle.type}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="avaliacoes" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
              <Star className="w-4 h-4 mr-1" />
              Avaliações
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              O Que Nossos Clientes Dizem
            </h2>
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-2xl font-bold">4.9/5</span>
            </div>
            <p className="text-lg text-gray-600">Baseado em mais de 500 avaliações verificadas</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Carlos Silva",
                rating: 5,
                comment: "Excelente atendimento! Resolveram o problema da injeção eletrônica do meu carro rapidamente. Preço justo e serviço de qualidade.",
                service: "Honda Civic"
              },
              {
                name: "Maria Santos",
                rating: 5,
                comment: "Oficina muito confiável. Já levei minha caminhonete várias vezes e sempre saio satisfeita. Profissionais competentes e honestos.",
                service: "Ford Ranger"
              },
              {
                name: "João Oliveira",
                rating: 5,
                comment: "Precisava de reparo no sistema de freios urgente. Foram muito rápidos e eficientes. Recomendo para todos!",
                service: "Onix"
              }
            ].map((review, index) => (
              <Card key={index} className="bg-white">
                <CardHeader>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{review.name}</CardTitle>
                  <Badge variant="secondary" className="w-fit">{review.service}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic">"{review.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-100">
                Entre em Contato
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Agende Seu Serviço Hoje
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Nossa equipe está pronta para cuidar do seu veículo. 
                Entre em contato e solicite um orçamento sem compromisso.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold">Telefone</p>
                    <p className="text-gray-600">(11) 9999-9999</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold">Endereço</p>
                    <p className="text-gray-600">Rua das Oficinas, 123 - Centro</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold">Horário de Funcionamento</p>
                    <p className="text-gray-600">Segunda a Sexta: 8h às 18h</p>
                    <p className="text-gray-600">Sábado: 8h às 12h</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Solicite um Orçamento</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Telefone</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="(11) 99999-9999"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Tipo de Serviço</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Selecione o serviço</option>
                    <option>Manutenção Preventiva</option>
                    <option>Injeção Eletrônica</option>
                    <option>Reparo do Motor</option>
                    <option>Sistema Elétrico</option>
                    <option>Suspensão</option>
                    <option>Freios</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Descrição do Problema</label>
                  <textarea 
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Descreva o problema ou serviço necessário"
                  ></textarea>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                  Enviar Solicitação
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Wrench className="w-8 h-8 text-blue-400" />
                <span className="text-2xl font-bold">AutoReparo</span>
              </div>
              <p className="text-gray-400">
                Sua oficina mecânica de confiança para todos os tipos de reparos automotivos.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Serviços</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Manutenção Preventiva</li>
                <li>Injeção Eletrônica</li>
                <li>Reparo de Motor</li>
                <li>Sistema Elétrico</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li>(11) 9999-9999</li>
                <li>contato@autoreparo.com</li>
                <li>Rua das Oficinas, 123</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Horários</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Seg-Sex: 8h às 18h</li>
                <li>Sábado: 8h às 12h</li>
                <li>Domingo: Fechado</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AutoReparo. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

