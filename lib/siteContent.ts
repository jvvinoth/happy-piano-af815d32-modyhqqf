export const siteContent = {
  metadata: {
    title: "Happy Piano",
    description: "Professional piano lessons in Kanagawa, Japan. Expert instruction for students of all ages and skill levels, from beginner to advanced.",
  },
  hero: {
    headline: "Unlock Your Musical Potential",
    subheadline: "Professional piano lessons in Kanagawa that inspire confidence and creativity",
    description: "Join students of all ages in discovering the joy of piano. From your first notes to advanced performance, we'll guide your musical journey with expert instruction in a warm, welcoming environment.",
    ctaText: "Start Your Piano Journey",
    imageUrl: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&h=800&fit=crop",
    imageAlt: "Student learning piano with instructor",
  },
  courses: {
    sectionTitle: "Piano Lessons for Every Level",
    sectionDescription: "Personalized instruction tailored to your goals and pace",
    items: [
      {
        title: "Beginner Piano",
        description: "Perfect for first-time learners. Master the fundamentals with patience and encouragement.",
        level: "Beginner",
        duration: "30-45 min",
        price: "¥3,500",
        features: [
          "Note reading and rhythm basics",
          "Proper hand position and technique",
          "Simple songs and exercises",
          "Music theory fundamentals",
        ],
        imageUrl: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=600&h=400&fit=crop",
      },
      {
        title: "Intermediate Piano",
        description: "Build on your foundation and explore diverse musical styles with confidence.",
        level: "Intermediate",
        duration: "45-60 min",
        price: "¥4,500",
        features: [
          "Advanced technique development",
          "Expanded repertoire",
          "Music interpretation skills",
          "Performance preparation",
        ],
        imageUrl: "https://images.unsplash.com/photo-1512733596533-7b00ccf8ebaf?w=600&h=400&fit=crop",
      },
      {
        title: "Advanced Piano",
        description: "Refine your artistry and tackle challenging repertoire with expert guidance.",
        level: "Advanced",
        duration: "60 min",
        price: "¥5,500",
        features: [
          "Complex classical pieces",
          "Advanced music theory",
          "Performance techniques",
          "Personal artistic development",
        ],
        imageUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&h=400&fit=crop",
      },
    ],
  },
  howItWorks: {
    sectionTitle: "How It Works",
    sectionDescription: "Getting started is easy",
    steps: [
      {
        stepNumber: 1,
        title: "Get in Touch",
        description: "Contact us through our form or email to discuss your musical goals and schedule.",
        icon: "✉️",
      },
      {
        stepNumber: 2,
        title: "Schedule Your First Lesson",
        description: "We'll find a convenient time for your first lesson at our studio in Kanagawa.",
        icon: "📅",
      },
      {
        stepNumber: 3,
        title: "Start Playing",
        description: "Begin your musical journey with personalized instruction tailored to your goals.",
        icon: "🎹",
      },
    ],
  },
  instructor: {
    sectionTitle: "Meet Your Instructor",
    sectionDescription: "Learn from an experienced and passionate teacher",
    name: "Your Happy Piano Instructor",
    credentials: [
      "Years of teaching experience with students of all ages",
      "Specialized training in piano pedagogy",
      "Patient and encouraging teaching style",
      "Personalized approach for each student",
    ],
    bio: "At Happy Piano, we believe that learning music should be joyful and rewarding. Our home studio in Kanagawa provides a comfortable, focused environment where students can thrive. Whether you're a child taking your first piano lesson or an adult returning to the keys, we'll create a learning experience that matches your pace and celebrates your progress.",
    imageUrl: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=600&h=600&fit=crop",
  },
  stats: {
    sectionTitle: "Our Impact",
    sectionDescription: "Building musical confidence in Kanagawa",
    items: [
      {
        value: "100+",
        label: "Students Taught",
        description: "Children and adults who've discovered the joy of piano",
      },
      {
        value: "5+",
        label: "Years Experience",
        description: "Of dedicated piano instruction",
      },
      {
        value: "⭐⭐⭐⭐⭐",
        label: "Student Satisfaction",
        description: "Students love learning at Happy Piano",
      },
    ],
  },
  cta: {
    headline: "Start Learning Today",
    description: "Join our community of piano students in Kanagawa. Whether you're 5 or 55, it's never too early or too late to start your musical journey.",
    buttonText: "Contact Us Now",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
  },
  contact: {
    sectionTitle: "Get Started",
    sectionDescription: "Have questions? Ready to book your first lesson? We'd love to hear from you.",
    location: "Home Studio, Kanagawa, Japan",
    locationNote: "Students come to our comfortable home studio",
    email: "hello@happypiano.com",
    form: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      messagePlaceholder: "Tell us about yourself and your piano goals...",
      submitText: "Send Message",
    },
  },
  footer: {
    tagline: "Happy Piano - Professional Piano Lessons in Kanagawa",
    location: "Home Studio, Kanagawa, Japan",
    copyright: "© 2024 Happy Piano. All rights reserved.",
  },
} as const;

export type SiteContent = typeof siteContent;
