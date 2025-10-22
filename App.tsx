import { SafeAreaView, ScrollView, View, Text, Image } from 'react-native'

// Interfaces TypeScript
interface ContactInfo {
  icon: string
  label: string
  value: string
}

interface Skill {
  id: string
  emoji: string
  name: string
}

interface Project {
  id: string
  emoji: string
  title: string
  description: string
  tags: string[]
}

// Datos Personales
const personalInfo = {
  name: 'Andres Felipe',
  title: 'Desarrollador React Native',
  avatar: 'https://i.pravatar.cc/150?img=33',
  bio: 'Soy un desarrollador apasionado por crear aplicaciones móviles. Me encanta aprender nuevas tecnologías y resolver problemas complejos. Busco siempre mejorar mis habilidades y compartir conocimientos.',
}

// Contactos
const contacts: ContactInfo[] = [
  { icon: '📧', label: 'Email', value: 'andresfelipe@email.com' },
  { icon: '📍', label: 'Ubicación', value: 'Bogotá, Colombia' },
  { icon: '🔗', label: 'GitHub', value: 'github.com/andresfelipe' },
]

// Skills
const skills: Skill[] = [
  { id: '1', emoji: '⚛️', name: 'React Native' },
  { id: '2', emoji: '📘', name: 'TypeScript' },
  { id: '3', emoji: '🎨', name: 'TailwindCSS' },
  { id: '4', emoji: '📱', name: 'Expo' },
  { id: '5', emoji: '🔥', name: 'JavaScript' },
  { id: '6', emoji: '🎯', name: 'Git & GitHub' },
]

// Projects
const projects: Project[] = [
  {
    id: '1',
    emoji: '👤',
    title: 'App de Perfil Personal',
    description:
      'Aplicación para mostrar información personal con diseño moderno y atractivo.',
    tags: ['React Native', 'TypeScript'],
  },
  {
    id: '2',
    emoji: '📋',
    title: 'Lista de Contactos',
    description: 'App para gestionar contactos con búsqueda rápida y fácil de usar.',
    tags: ['React Native', 'FlatList'],
  },
  {
    id: '3',
    emoji: '🎯',
    title: 'TODO List',
    description: 'Gestor de tareas con funcionalidad completa CRUD para organizar tu día.',
    tags: ['React Native', 'useState'],
  },
  {
    id: '4',
    emoji: '🌟',
    title: 'App de Clima',
    description:
      'Aplicación que muestra el clima actual y pronóstico semanal con diseño moderno.',
    tags: ['React Native', 'API', 'TypeScript'],
  },
  {
    id: '5',
    emoji: '🛒',
    title: 'Carrito de Compras',
    description:
      'Simulación de un carrito de compras con agregación de productos y total dinámico.',
    tags: ['React Native', 'useState', 'Context'],
  },
]

// Componentes Reutilizables
function SkillCard({ emoji, name }: { emoji: string; name: string }) {
  return (
    <View className="bg-white rounded-lg p-4 mb-3 flex-row items-center border border-gray-200">
      <Text className="text-3xl mr-3">{emoji}</Text>
      <Text className="text-lg font-semibold text-gray-800">{name}</Text>
    </View>
  )
}

function ProjectCard({ emoji, title, description, tags }: Project) {
  return (
    <View className="bg-white rounded-xl p-5 mb-4 border border-gray-200">
      {/* Header */}
      <View className="flex-row items-center mb-3">
        <Text className="text-3xl mr-3">{emoji}</Text>
        <Text className="text-xl font-bold text-gray-900 flex-1">{title}</Text>
      </View>

      {/* Descripción */}
      <Text className="text-base text-gray-600 mb-3 leading-5">{description}</Text>

      {/* Tags */}
      <View className="flex-row flex-wrap">
        {tags.map((tag, index) => (
          <View
            key={index}
            className="bg-blue-100 rounded-full px-3 py-1 mr-2 mb-2"
          >
            <Text className="text-sm text-blue-700 font-medium">{tag}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}

// Componente Principal
export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View className="bg-gradient-to-r from-blue-600 to-purple-600 h-48 items-center justify-end pb-10">
          <Text className="text-white text-3xl font-bold">MI APP PERSONAL</Text>
        </View>

        {/* AVATAR */}
        <View className="items-center -mt-16">
          <Image
            source={{ uri: personalInfo.avatar }}
            className="w-32 h-32 rounded-full border-4 border-white"
          />
        </View>

        {/* NOMBRE Y TÍTULO */}
        <View className="items-center mt-4 px-5">
          <Text className="text-3xl font-bold text-gray-900">{personalInfo.name}</Text>
          <Text className="text-lg text-gray-600 mt-1">{personalInfo.title}</Text>
        </View>

        {/* CONTACTO */}
        <View className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200">
          {contacts.map((contact, index) => (
            <View
              key={index}
              className={`flex-row items-center ${index < contacts.length - 1 ? 'mb-4' : ''}`}
            >
              <Text className="text-2xl mr-3">{contact.icon}</Text>
              <View className="flex-1">
                <Text className="text-sm text-gray-500">{contact.label}</Text>
                <Text className="text-base text-gray-900 font-medium">{contact.value}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* SOBRE MÍ */}
        <View className="mx-5 mt-6 bg-white rounded-xl p-5 border border-gray-200">
          <Text className="text-xl font-bold text-gray-900 mb-3">Sobre Mí</Text>
          <Text className="text-base text-gray-600 leading-6">{personalInfo.bio}</Text>
        </View>

        {/* SEPARADOR */}
        <View className="h-px bg-gray-300 mx-5 my-8" />

        {/* MIS HABILIDADES */}
        <View className="mx-5">
          <Text className="text-2xl font-bold text-gray-900 mb-4">💪 Mis Habilidades</Text>
          {skills.map((skill) => (
            <SkillCard key={skill.id} emoji={skill.emoji} name={skill.name} />
          ))}
        </View>

        {/* SEPARADOR */}
        <View className="h-px bg-gray-300 mx-5 my-8" />

        {/* MIS PROYECTOS */}
        <View className="mx-5 mb-10">
          <Text className="text-2xl font-bold text-gray-900 mb-4">🚀 Mis Proyectos</Text>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              emoji={project.emoji}
              title={project.title}
              description={project.description}
              tags={project.tags}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
