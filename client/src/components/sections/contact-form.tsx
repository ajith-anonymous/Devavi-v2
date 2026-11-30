import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MessageSquare, CheckCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Container from '@/components/ui/container';
import { Card, CardContent } from '@/components/ui/card';
import { contactFormSchema, type ContactForm } from '@shared/schema';
import { openContactEmail } from '@/lib/contact';
import { EMAIL } from '@/content/site';

const SERVICE_OPTIONS = [
  'Performance Marketing — Google',
  'Performance Marketing — Meta',
  'Performance Marketing — Google & Meta',
] as const;

const benefits = [
  {
    icon: MessageSquare,
    title: 'Free strategy call',
    description: 'We\'ll audit your current setup and give you honest feedback',
  },
  {
    icon: CheckCircle,
    title: 'Realistic projections',
    description: 'No inflated promises, just honest numbers based on your industry',
  },
  {
    icon: Clock,
    title: 'Direct follow-up',
    description: 'Your details open in a prefilled email draft for you to send',
  },
];

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const form = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    },
  });

  const selectedService = form.watch('service');

  const onSubmit = (data: ContactForm) => {
    openContactEmail(data);
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-slate-900 text-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-section text-white mb-6">
              Ready for clarity-first performance marketing?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              We work with no more than 20 clients at a time. If you're looking for an agency that prioritizes results over rhetoric, let's talk.
            </p>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-300">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Card>
            <CardContent className="p-8">
              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Email draft opened.
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Send the draft in your email app to complete your request. If it didn’t open, email{' '}
                    <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">
                    Write another email
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Work Email *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="you@company.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="+91 98765 43210" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your company name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="service"
                      render={() => (
                        <FormItem>
                          <FormLabel>Services of Interest *</FormLabel>
                          <div className="flex flex-col gap-2">
                            {SERVICE_OPTIONS.map((option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => form.setValue('service', option, { shouldValidate: true })}
                                className={`text-left px-3 py-2.5 rounded-lg border text-sm transition-all duration-150 ${
                                  selectedService === option
                                    ? 'border-primary/70 bg-primary/10 text-foreground font-medium ring-1 ring-primary/50'
                                    : 'border-border text-muted-foreground hover:border-border hover:text-foreground'
                                }`}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about your business and marketing goals..."
                              className="resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                    >
                      Open email draft
                    </Button>
                  </form>
                </Form>
              )}

              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Prefer to schedule directly?
                </p>
                <a
                  href="#"
                  className="text-primary hover:text-primary/80 font-medium transition-colors"
                >
                  Book a 30-minute call →
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}
