"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Building, Building2, ChefHat, Dumbbell, Heart, Mail, MessageCircle, Star } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="slide-background"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            {name: "Rooms", id: "rooms"},
            {name: "Amenities", id: "amenities"},
            {name: "Dining", id: "dining"},
            {name: "About", id: "about"},
            {name: "Contact", id: "contact"}
          ]}
          brandName="Grand Vista Hotel"
          button={{
            text: "Book Now",
            href: "https://booking.example.com"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Experience Luxury Beyond Compare"
          description="Discover exceptional hospitality at Grand Vista Hotel, where every detail is crafted for your perfect stay"
          tag="5-Star Luxury"
          tagIcon={Star}
          buttons={[
            {
              text: "Book Your Stay",
              href: "https://booking.example.com"
            },
            {
              text: "Explore Rooms",
              href: "rooms"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/189295/pexels-photo-189295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Luxury hotel lobby with elegant interior design"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="Where timeless elegance meets modern luxury, creating unforgettable experiences in the heart of the city"
          buttons={[
            {
              text: "Our Story",
              href: "about"
            },
            {
              text: "View Gallery",
              href: "gallery"
            }
          ]}
        />
      </div>

      <div id="amenities" data-section="amenities">
        <FeatureCardTwo
          title="Premium Amenities"
          description="Indulge in world-class facilities designed for your comfort and convenience"
          tag="Facilities"
          tagIcon={Building}
          features={[
            {
              title: "Spa & Wellness Center",
              description: "Rejuvenate your body and mind in our award-winning spa with therapeutic treatments",
              icon: Heart,
              button: {
                text: "Book Treatment",
                href: "spa"
              }
            },
            {
              title: "Fine Dining Restaurant",
              description: "Savor exquisite cuisine crafted by world-renowned chefs in an elegant atmosphere",
              icon: ChefHat,
              button: {
                text: "View Menu",
                href: "dining"
              }
            },
            {
              title: "Business Center",
              description: "State-of-the-art facilities for meetings, conferences, and business needs",
              icon: Building2,
              button: {
                text: "Learn More",
                href: "business"
              }
            },
            {
              title: "Fitness Center",
              description: "Maintain your wellness routine with premium equipment and personal training",
              icon: Dumbbell,
              button: {
                text: "View Hours",
                href: "fitness"
              }
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Guests Say"
          description="Read authentic reviews from our valued guests"
          tag="Reviews"
          tagIcon={MessageCircle}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "CEO",
              company: "Tech Innovations Inc",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Johnson portrait"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Marketing Director",
              company: "Global Solutions Ltd",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/6894103/pexels-photo-6894103.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Chen portrait"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Travel Blogger",
              company: "Wanderlust Adventures",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/8425032/pexels-photo-8425032.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emily Rodriguez portrait"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Investment Manager",
              company: "Capital Partners Group",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/5716037/pexels-photo-5716037.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Kim portrait"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about your stay"
          textPosition="left"
          faqs={[
            {
              id: "1",
              title: "What time is check-in and check-out?",
              content: "Check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request and subject to availability."
            },
            {
              id: "2",
              title: "Do you offer airport transportation?",
              content: "Yes, we provide luxury airport transfer services. Please contact our concierge to arrange transportation with 24 hours advance notice."
            },
            {
              id: "3",
              title: "What amenities are included in the room rate?",
              content: "All rooms include complimentary Wi-Fi, 24-hour room service, daily housekeeping, access to fitness center, and concierge services."
            },
            {
              id: "4",
              title: "Is parking available at the hotel?",
              content: "We offer both self-parking and valet parking services. Valet parking is available 24/7 for your convenience."
            },
            {
              id: "5",
              title: "Can I cancel or modify my reservation?",
              content: "Reservations can be cancelled or modified up to 24 hours before arrival without penalty. Please contact our reservations team for assistance."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Stay Connected"
          tagIcon={Mail}
          title="Subscribe to Our Newsletter"
          description="Get exclusive offers, special packages, and updates about Grand Vista Hotel delivered to your inbox"
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive promotional emails. You can unsubscribe at any time."
          imageSrc="https://images.pexels.com/photos/7168582/pexels-photo-7168582.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Grand Vista Hotel exterior at sunset"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Hotel",
              items: [
                {label: "Rooms & Suites", href: "rooms"},
                {label: "Amenities", href: "amenities"},
                {label: "Dining", href: "dining"},
                {label: "Gallery", href: "gallery"}
              ]
            },
            {
              title: "Services",
              items: [
                {label: "Spa & Wellness", href: "spa"},
                {label: "Business Center", href: "business"},
                {label: "Concierge", href: "concierge"},
                {label: "Room Service", href: "room-service"}
              ]
            },
            {
              title: "Support",
              items: [
                {label: "Contact Us", href: "contact"},
                {label: "FAQ", href: "faq"},
                {label: "Reservations", href: "reservations"},
                {label: "Special Offers", href: "offers"}
              ]
            }
          ]}
          copyrightText="© 2025 Grand Vista Hotel. All rights reserved."
          logoSrc="/brand/hotel-logo.svg"
        />
      </div>
    </ThemeProvider>
  );
}