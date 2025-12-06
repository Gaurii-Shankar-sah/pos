// types/index.ts
export interface Feature {
  title: string
  description: string
  icon: string
  details: string
}

export interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  quote: string
  avatar: string
}

export interface FAQ {
  question: string
  answer: string
}

export interface Plan {
  name: string
  price: {
    monthly: number
    yearly: number
  }
  features: string[]
  excluded: string[]
  cta: string
  popular: boolean
}