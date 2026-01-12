export interface Project {
  name: string
  slug: string
  description: string
  date: Date
  url?: string
  githubUrl?: string
  tags: string[]
  asset?: string
}

export const projects: Project[] = [
  {
    name: 'React Native QR Code Composer',
    slug: 'react-native-qrcode-composer',
    description: 'A customizable QR Code generator for React Native based on react-native-qrcode-svg',
    date: new Date('2024-01-01',),
    githubUrl: 'https://github.com/afonsograca/react-native-qrcode-composer',
    tags: ['React Native', 'QR Code', 'TypeScript',],
    asset: '/images/projects/qrcode.png',
  },
]
