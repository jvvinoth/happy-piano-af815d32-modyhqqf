import Image from 'next/image';
import { siteContent } from '@/lib/siteContent';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-orange-50 to-blue-50 overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
                  {siteContent.hero.headline}
                </h1>
                <p className="text-xl md:text-2xl text-orange-600 font-medium">
                  {siteContent.hero.subheadline}
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {siteContent.hero.description}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 py-6 h-auto"
                  asChild
                >
                  <a href="#contact">{siteContent.hero.ctaText}</a>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-blue-500 text-blue-600 hover:bg-blue-50 text-lg px-8 py-6 h-auto"
                  asChild
                >
                  <a href="#courses">View Courses</a>
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={siteContent.hero.imageUrl}
                alt={siteContent.hero.imageAlt}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              {siteContent.courses.sectionTitle}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.courses.sectionDescription}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteContent.courses.items.map((course, index) => (
              <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow">
                <div className="relative h-48 w-full">
                  <Image
                    src={course.imageUrl}
                    alt={course.title}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-blue-500 hover:bg-blue-600">
                      {course.level}
                    </Badge>
                    <span className="text-sm text-gray-500">{course.duration}</span>
                  </div>
                  <CardTitle className="text-2xl">{course.title}</CardTitle>
                  <CardDescription className="text-base">{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-2">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="text-orange-500 mt-0.5">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex items-center justify-between border-t pt-6">
                  <span className="text-2xl font-bold text-blue-600">{course.price}</span>
                  <Button className="bg-orange-500 hover:bg-orange-600" asChild>
                    <a href="#contact">Enroll</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              {siteContent.howItWorks.sectionTitle}
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              {siteContent.howItWorks.sectionDescription}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {siteContent.howItWorks.steps.map((step, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-orange-500 rounded-full flex items-center justify-center text-4xl shadow-lg">
                  {step.icon}
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-orange-600">
                    Step {step.stepNumber}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              {siteContent.instructor.sectionTitle}
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              {siteContent.instructor.sectionDescription}
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl order-2 md:order-1">
                <Image
                  src={siteContent.instructor.imageUrl}
                  alt={siteContent.instructor.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-6 order-1 md:order-2">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {siteContent.instructor.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {siteContent.instructor.bio}
                </p>
                <div className="space-y-3">
                  <h4 className="font-semibold text-lg text-gray-900">Credentials & Approach:</h4>
                  <ul className="space-y-2">
                    {siteContent.instructor.credentials.map((credential, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-600">
                        <span className="text-blue-500 mt-0.5">✓</span>
                        <span>{credential}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {siteContent.stats.sectionTitle}
            </h2>
            <p className="text-lg md:text-xl text-blue-100">
              {siteContent.stats.sectionDescription}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {siteContent.stats.items.map((stat, index) => (
              <div key={index} className="text-center space-y-3 p-6 bg-white/10 rounded-xl backdrop-blur-sm">
                <div className="text-4xl md:text-5xl font-bold text-orange-400">
                  {stat.value}
                </div>
                <div className="text-xl font-semibold">
                  {stat.label}
                </div>
                <p className="text-blue-100">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-orange-500 to-orange-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src={siteContent.cta.imageUrl}
            alt="Piano keys"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {siteContent.cta.headline}
            </h2>
            <p className="text-lg md:text-xl text-orange-50">
              {siteContent.cta.description}
            </p>
            <Button 
              size="lg" 
              className="bg-white text-orange-600 hover:bg-gray-100 text-lg px-8 py-6 h-auto shadow-xl"
              asChild
            >
              <a href="#contact">{siteContent.cta.buttonText}</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              {siteContent.contact.sectionTitle}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.contact.sectionDescription}
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Location</h3>
                  <p className="text-gray-600">{siteContent.contact.location}</p>
                  <p className="text-sm text-gray-500 mt-1">{siteContent.contact.locationNote}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Email</h3>
                  <a 
                    href={`mailto:${siteContent.contact.email}`}
                    className="text-blue-600 hover:text-blue-700 underline"
                  >
                    {siteContent.contact.email}
                  </a>
                </div>
                <div className="pt-6">
                  <Card className="bg-gradient-to-br from-blue-50 to-orange-50 border-none">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-700">
                        <strong className="text-blue-600">Note:</strong> Lessons take place at our comfortable home studio in Kanagawa. We welcome students of all ages and skill levels!
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                  <CardDescription>We'll get back to you within 24 hours</CardDescription>
                </CardHeader>
                <CardContent>
                  <form 
                    action={`mailto:${siteContent.contact.email}`}
                    method="POST"
                    encType="text/plain"
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input 
                        id="name" 
                        name="name"
                        placeholder={siteContent.contact.form.namePlaceholder}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        name="email"
                        type="email"
                        placeholder={siteContent.contact.form.emailPlaceholder}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        name="message"
                        placeholder={siteContent.contact.form.messagePlaceholder}
                        rows={5}
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-orange-500 hover:bg-orange-600"
                      size="lg"
                    >
                      {siteContent.contact.form.submitText}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold text-orange-400">Happy Piano</h3>
            <p className="text-gray-400">{siteContent.footer.tagline}</p>
            <p className="text-gray-500 text-sm">{siteContent.footer.location}</p>
            <div className="pt-6 border-t border-gray-800">
              <p className="text-gray-500 text-sm">{siteContent.footer.copyright}</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
