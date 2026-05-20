import {
  Camera,
  MapPin,
  Users,
  Stethoscope,
  Home,
  DollarSign,
  ArrowRight,
  ChevronRight,
  Heart,
  Shield,
  Activity,
  CheckCircle2
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Landing = () => {
  const navigate = useNavigate()
  const isLoggedIn = !!localStorage.getItem('currentUser')

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white"></div>
          <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-b from-purple-100/40 to-transparent blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-t from-blue-100/40 to-transparent blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-indigo-50 mb-8 animate-fade-in">
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span className="text-sm font-semibold text-gray-600">Trusted by 10,000+ Animal Lovers</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-8 leading-[1.1]">
            Connecting Hearts to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
              Saving Lives
            </span>
          </h1>

          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            India's most comprehensive platform for animal welfare. From AI-powered disease detection to ethical adoption and community rescue efforts—we're building a safer world for every paw.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate(isLoggedIn ? '/adopt' : '/login')}
              className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-gray-800 transition-all transform hover:-translate-y-1 hover:shadow-xl flex items-center justify-center gap-2"
            >
              Start Rescuing
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate(isLoggedIn ? '/disease' : '/login')}
              className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-bold text-lg hover:border-indigo-100 hover:bg-indigo-50/50 transition-all flex items-center justify-center gap-2"
            >
              <Camera className="w-5 h-5 text-indigo-600" />
              Detect Disease
            </button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4 border-t border-gray-100 pt-10">
            {[
              { label: 'Animals Rescued', value: '500+', color: 'text-blue-600' },
              { label: 'Active Volunteers', value: '2,000+', color: 'text-purple-600' },
              { label: 'Successful Adoptions', value: '1,200+', color: 'text-pink-600' },
              { label: 'Cities Covered', value: '15+', color: 'text-indigo-600' },
            ].map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <dt className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.value}</dt>
                <dd className="text-sm font-medium text-gray-500 uppercase tracking-wide">{stat.label}</dd>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-indigo-600 font-semibold tracking-wide uppercase mb-3">Our Ecosystem</h2>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Complete Care for Every Animal
            </h2>
            <p className="text-xl text-gray-600">
              We've built a suite of tools to handle every aspect of animal welfare, from emergency rescue to lifelong care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-indigo-100"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={feature.iconColor}>{feature.icon}</div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6 min-h-[80px]">
                  {feature.description}
                </p>
                <a href={feature.link} className="inline-flex items-center text-indigo-600 font-semibold group-hover:gap-2 transition-all">
                  Explore Feature
                  <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Making Rescue Simple & Efficient
              </h2>
              <p className="text-lg text-gray-600 mb-10">
                Our platform streamlines the complex process of animal rescue. Whether you're a first-time rescuer or an experienced vet, we provide the tools you need.
              </p>

              <div className="space-y-8">
                {[
                  {
                    title: 'Spot & Report',
                    desc: 'Found an injured animal? Snap a photo and pin the location. Our network is alerted instantly.',
                    icon: <MapPin className="w-6 h-6 text-white" />,
                    color: 'bg-blue-500'
                  },
                  {
                    title: 'AI Diagnosis',
                    desc: 'Use our advanced AI to get immediate preliminary health assessments for skin conditions.',
                    icon: <Activity className="w-6 h-6 text-white" />,
                    color: 'bg-indigo-500'
                  },
                  {
                    title: 'Connect & Heal',
                    desc: 'Match with nearby vets, fosters, or shelters who can provide the necessary care.',
                    icon: <Users className="w-6 h-6 text-white" />,
                    color: 'bg-purple-500'
                  }
                ].map((step, i) => (
                  <div key={i} className="flex gap-6">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${step.color} flex items-center justify-center shadow-lg`}>
                      {step.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-50"></div>
              <div className="relative bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-2xl">
                {/* Mock UI Element */}
                <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                    <div>
                      <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 w-24 bg-gray-100 rounded"></div>
                    </div>
                  </div>
                  <div className="h-48 bg-gray-100 rounded-xl mb-4"></div>
                  <div className="flex gap-2">
                    <div className="h-10 flex-1 bg-indigo-600 rounded-lg"></div>
                    <div className="h-10 flex-1 bg-gray-100 rounded-lg"></div>
                  </div>
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-50 flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Verified Rescue</div>
                    <div className="text-xs text-gray-500">Just now</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
            {/* Decorative circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">
              Ready to Change a Life?
            </h2>
            <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto relative z-10">
              Whether you want to adopt, foster, or just help a stray in need, your journey starts here. Join our community today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button
                onClick={() => navigate('/signup')}
                className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-lg"
              >
                Create Free Account
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-4 bg-indigo-500/30 border border-white/30 text-white rounded-xl font-bold text-lg hover:bg-indigo-500/40 transition-colors backdrop-blur-sm"
              >
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing

const features = [
  {
    icon: <Camera className="w-7 h-7" />,
    title: 'AI Disease Detection',
    description:
      'Instant, AI-powered analysis of skin conditions for dogs, cats, and cows. Get preliminary diagnosis and treatment recommendations in seconds.',
    link: '/disease',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    icon: <MapPin className="w-7 h-7" />,
    title: 'Smart Rescue Matching',
    description:
      'Our location-based algorithm connects injured animals with the nearest available rescuers and volunteers for rapid response.',
    link: '/adopt',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600'
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: 'Ethical Breeders',
    description:
      'A transparent marketplace for verified breeders committed to high welfare standards. View health records and facility certifications.',
    link: '/ethical-breeding',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  {
    icon: <Stethoscope className="w-7 h-7" />,
    title: 'Veterinary Network',
    description:
      'Access a curated network of trusted veterinarians. Book appointments, get emergency advice, and manage digital health records.',
    link: '/vets',
    bgColor: 'bg-red-50',
    iconColor: 'text-red-600'
  },
  {
    icon: <Home className="w-7 h-7" />,
    title: 'Verified Boarding',
    description:
      'Find safe, vetted boarding facilities and temporary foster homes for animals in transition or when you need to travel.',
    link: "/boarding",
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600'
  },
  {
    icon: <DollarSign className="w-7 h-7" />,
    title: 'Transparent Giving',
    description:
      'Support rescue operations through our transparent trust fund. Track exactly how your donations are being used to save lives.',
    link: '/donation',
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-600'
  },
]
