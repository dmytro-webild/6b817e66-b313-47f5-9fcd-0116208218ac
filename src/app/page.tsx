"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Leaf } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Projects",
          id: "#projects",
        },
        {
          name: "Why Choose Us",
          id: "#metrics",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Grass Crew Landscaping"
    />
  </div>

  <div id="home" data-section="home">
      <HeroOverlayTestimonial
      title="Transform Your Outdoor Space with Grass Crew Landscaping"
      description="Expert design and meticulous care for stunning lawns, gardens, and outdoor living areas that truly reflect your style."
      testimonials={[
        {
          name: "Sarah & John D.",
          handle: "@HappyHomeowners",
          testimonial: "Grass Crew transformed our unruly backyard into a serene oasis. Their team was professional, creative, and incredibly efficient. We couldn't be happier with the results!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-emotions-healthy-lifestyle-vertical-close-up-outdoors-portrait-young-mature-bearded-caucasian-male-gardener-blue-t-shirt-smiling-working-garden_176420-19951.jpg",
          imageAlt: "Sarah and John D. happy with their new garden",
        },
        {
          name: "Michael R.",
          handle: "@PropertyMgmt",
          testimonial: "Our commercial property has never looked better. Grass Crew handles everything from weekly maintenance to seasonal plantings with exceptional attention to detail.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-near-road-stops-car-hitchhiking_169016-20557.jpg",
          imageAlt: "Michael R. testimonial about commercial property",
        },
        {
          name: "Emily S.",
          handle: "@GardenLover",
          testimonial: "They listened to my vision and brought it to life, exceeding all expectations. My garden is now a vibrant, peaceful retreat. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/emotional-young-darkskinned-curly-man-floral-shirt-color-tshirt-rising-ginger-crazy-guy-poses-outside_197531-28858.jpg",
          imageAlt: "Emily S. enjoying her vibrant garden",
        },
        {
          name: "David K.",
          handle: "@OutdoorLiving",
          testimonial: "The new patio and outdoor kitchen are fantastic! Grass Crew's hardscaping work is top-notch, durable, and beautiful. Perfect for entertaining.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/kids-learnign-about-environment_23-2149176587.jpg",
          imageAlt: "David K. with his new patio and outdoor kitchen",
        },
        {
          name: "Jessica L.",
          handle: "@EcoGardener",
          testimonial: "I appreciate their commitment to sustainable practices. My native plant garden is thriving and requires minimal water, thanks to their expertise.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-young-man_158595-231.jpg",
          imageAlt: "Jessica L. with her sustainable garden",
        },
      ]}
      testimonialRotationInterval={5000}
      buttons={[
        {
          text: "Get a Free Estimate",
          href: "#contact",
        },
        {
          text: "Explore Our Work",
          href: "#projects",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/alpine-meadow_1398-3949.jpg"
      imageAlt="Lush, well-maintained garden with a modern patio and seating area"
      showBlur={true}
      textPosition="bottom"
      avatars={[
        {
          src: "asset://home-avatar-1",
          alt: "Happy client Sarah",
        },
        {
          src: "asset://home-avatar-2",
          alt: "Satisfied client John",
        },
        {
          src: "asset://home-avatar-3",
          alt: "Delighted customer Emily",
        },
        {
          src: "asset://home-avatar-4",
          alt: "Pleased client David",
        },
        {
          src: "asset://home-avatar-5",
          alt: "Enthusiastic client Jessica",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="Crafting Beautiful Landscapes Since 2010"
      description="Grass Crew Landscaping is dedicated to creating breathtaking outdoor environments that enhance the beauty and value of your property. We combine artistic vision with practical expertise to deliver exceptional results."
      subdescription="Our passion for horticulture and design drives us to exceed expectations on every project, big or small. We believe in sustainable practices and personalized service, ensuring your landscape thrives for years to come."
      icon={Leaf}
      imageSrc="http://img.b2bpic.net/free-photo/local-retailer-taking-care-his-client_23-2149349462.jpg"
      imageAlt="Landscaper planting flowers in a well-designed garden bed"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Landscape Design & Planning",
          description: "Collaborate with our experts to bring your dream outdoor space to life with custom designs and detailed plans.",
          imageSrc: "http://img.b2bpic.net/free-photo/eyeglasses-paper-plan-table_23-2148039940.jpg",
          imageAlt: "Architectural drawing of a landscape design",
          buttonIcon: "Brush",
        },
        {
          title: "Installation & Construction",
          description: "Our skilled team handles everything from planting to hardscaping, ensuring precise and high-quality execution of your project.",
          imageSrc: "http://img.b2bpic.net/free-photo/installing-ceramic-floor-tiles-construction-site-construction-workers-workers-laying-tiles-floor-with-cement-adhesive-renovating-floor_166373-2132.jpg",
          imageAlt: "Landscaping team installing new patio stones",
          buttonIcon: "Hammer",
        },
        {
          title: "Lawn & Garden Maintenance",
          description: "Keep your landscape pristine with our regular mowing, pruning, fertilization, and seasonal clean-up services.",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-man-shoveling-leaves-with-garden-tools_259150-59028.jpg",
          imageAlt: "Gardener mowing a lush green lawn",
          buttonIcon: "TreePine",
        },
        {
          title: "Irrigation Systems",
          description: "Efficient watering solutions designed to conserve water and keep your plants healthy, including smart sprinkler systems.",
          imageSrc: "http://img.b2bpic.net/free-photo/french-bulldog-drinking-water-from-hose-park_176420-3856.jpg",
          imageAlt: "Automatic sprinkler system watering a lawn",
          buttonIcon: "Droplet",
        },
      ]}
      title="Our Comprehensive Landscaping Services"
      description="From initial design to ongoing maintenance, we offer a full spectrum of services to keep your property looking its best year-round, tailored to your unique needs."
    />
  </div>

  <div id="projects" data-section="projects">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      carouselMode="buttons"
      products={[
        {
          id: "p1",
          name: "Backyard Oasis Design",
          price: "Custom Project",
          imageSrc: "http://img.b2bpic.net/free-photo/rustic-patio-with-deck-furniture-vegetation_23-2150698334.jpg",
          imageAlt: "Luxurious backyard oasis with pool and lush landscaping",
        },
        {
          id: "p2",
          name: "Native & Sustainable Gardens",
          price: "Eco-Friendly",
          imageSrc: "http://img.b2bpic.net/free-photo/content-girl-working-with-flowers-shop_23-2147761043.jpg",
          imageAlt: "Beautiful native plant garden designed for sustainability",
        },
        {
          id: "p3",
          name: "Residential Front Yard Makeover",
          price: "Enhanced Curb Appeal",
          imageSrc: "http://img.b2bpic.net/free-photo/black-wooden-door-near-green-plant_413556-62.jpg",
          imageAlt: "Stunning residential front yard with manicured lawn and garden beds",
        },
        {
          id: "p4",
          name: "Commercial Landscape Management",
          price: "Business Solutions",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-saleswoman-beige-business-suit-holding-blue-folder-with-work-documents-standing_1258-194074.jpg",
          imageAlt: "Professionally maintained commercial building landscape",
        },
        {
          id: "p5",
          name: "Water Feature Installation",
          price: "Tranquil Additions",
          imageSrc: "http://img.b2bpic.net/free-photo/kamenitza-temporary-rain-water-pool_181624-3475.jpg",
          imageAlt: "Garden with a natural-looking waterfall and pond",
        },
        {
          id: "p6",
          name: "Custom Hardscaping & Patios",
          price: "Durable & Elegant",
          imageSrc: "http://img.b2bpic.net/free-photo/sky-old-grass-summer-nobody_1203-5139.jpg",
          imageAlt: "Custom stone patio with an outdoor fireplace and seating",
        },
      ]}
      title="Our Featured Landscaping Projects"
      description="Explore a selection of our recent transformations, showcasing our commitment to quality, innovative design, and meticulous craftsmanship across various property types."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Experience and Excellence You Can Trust"
      tag="Why Choose Us"
      metrics={[
        {
          id: "m1",
          value: "14+",
          description: "Years of Dedicated Service",
        },
        {
          id: "m2",
          value: "500+",
          description: "Projects Completed Successfully",
        },
        {
          id: "m3",
          value: "98%",
          description: "Client Satisfaction Rate",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Grass Crew Landscaping transformed our unruly backyard into a serene oasis. Their team was professional, creative, and incredibly efficient. We couldn't be happier with the results and spend"
      rating={5}
      author="Sarah & John D., Homeowners"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-brunette-female-with-glad-expression-outdoor-terrace-cafe_273609-2822.jpg",
          alt: "Sarah D.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-standing-garden-showing-ok-gesture-looking-camera_259150-59030.jpg",
          alt: "John D.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-young-company-friends-sitting-park-traveling-looking-map-sightseeing-man-women-having-fun-together_285396-8651.jpg",
          alt: "Happy Couple",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-beautiful-senior-woman-showing-okay-gesture-approve-like-idea-guarantee-service_176420-31670.jpg",
          alt: "Garden Enthusiast",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="reveal-blur"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "What areas do you serve?",
          content: "We proudly serve the greater metropolitan area and surrounding counties. Please contact us to confirm service availability in your specific location.",
        },
        {
          id: "faq2",
          title: "How do I get a free estimate?",
          content: "You can request a free estimate by filling out the contact form on our website, calling us directly, or sending an email. We'll schedule a convenient time to assess your property.",
        },
        {
          id: "faq3",
          title: "Do you offer eco-friendly landscaping options?",
          content: "Yes, we specialize in sustainable and eco-friendly landscaping, including native plant gardens, drought-tolerant designs, and organic lawn care solutions tailored to your preferences.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Find answers to common questions about our services, pricing, and process to help you make informed decisions."
      faqsAnimation="slide-up"
      textPosition="left"
      showCard={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Ready for Your Dream Landscape?"
      description="Contact us today for a free consultation and let's start planning your perfect outdoor space. We look forward to hearing from you!"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your project or inquiry...",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/greenhouse-owner-presenting-flowers-options-potential-customer-retailer_158595-6987.jpg"
      imageAlt="Landscaping expert consulting with a client in a beautiful garden"
      mediaAnimation="opacity"
      mediaPosition="right"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Landscape Design",
              href: "#services",
            },
            {
              label: "Installation",
              href: "#services",
            },
            {
              label: "Maintenance",
              href: "#services",
            },
            {
              label: "Irrigation",
              href: "#services",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Work",
              href: "#projects",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Grass Crew Landscaping. All rights reserved."
      bottomRightText="Privacy Policy | Terms of Service"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
