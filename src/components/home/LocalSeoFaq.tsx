'use client';

import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import SectionHeader from '@/components/shared/SectionHeader';
import AnimateOnScroll from '@/components/shared/AnimateOnScroll';

const faqs = [
  {
    question: 'Where can I find a Pain Clinic and PMR Specialist near me in Thanjavur?',
    answer:
      'NandaN Robotic Rehabilitation Centre at 27, Vallalar Nagar 3rd Street Corner, Manojipatti Road, Thanjavur (613004) offers a dedicated Pain Clinic and Physical Medicine & Rehabilitation (PMR) consultations with Dr. D. Balamurali (MBBS, D.PMR, FIPM) for back pain, neck pain, joint pain, sciatica, and nerve pain.',
  },
  {
    question: 'Do you have an Artificial Limb Centre for Prosthesis and Orthosis in Thanjavur?',
    answer:
      'Yes. Our in-house Artificial Limb Centre (Prosthetic and Orthotic Centre) operates from 10:00 AM to 6:00 PM, fabricating and fitting custom upper and lower limb prostheses, AFO/KAFO orthoses, splints, and diabetic footwear on-site.',
  },
  {
    question: 'Do you treat orthopaedic and neurological rehabilitation cases?',
    answer:
      'Yes. Our PMR specialist and physiotherapy team treat both orthopaedic conditions (joint pain, arthritis, post-fracture and post-surgical rehab, sports injuries) and neurological conditions (stroke hemiplegia, spinal cord injury, traumatic brain injury, cerebral palsy, and gait disorders) using robotic gait training.',
  },
  {
    question: 'Is a Dentist and Dental Surgeon available at the same clinic?',
    answer:
      'Yes. Dr. Bala Dental Clinic is located on-site and led by Dr. G. Yasothai (BDS, MBA), providing Dental Surgeon consultations, dental implants, orthodontics (braces & clear aligners), root canal treatment, wisdom tooth removal, and family dental care.',
  },
];

const serviceAreas = [
  'Vallalar Nagar',
  'Manojipatti Road',
  'Medical College Road',
  'Thanjavur New Bus Stand',
  'Kumbakonam',
  'Pudukkottai',
  'Mannargudi',
  'Pattukkottai',
  'Tiruvarur',
];

export default function LocalSeoFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white border-t border-border/30">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
        <SectionHeader
          number="07"
          label="FREQUENTLY ASKED QUESTIONS"
          title="Pain Clinic, PMR, Prosthetics & Dental Care in Thanjavur"
          centered
        />

        <div className="mt-12 space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <AnimateOnScroll key={idx} animation="fade-up" delay={idx * 60}>
                <div className="border border-border-light rounded-2xl bg-offwhite overflow-hidden transition-shadow hover:shadow-md">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-text-primary hover:text-teal-primary transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base md:text-lg">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 text-teal-primary transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-text-secondary leading-relaxed border-t border-border/30 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>

        <AnimateOnScroll animation="fade-up" delay={200}>
          <div className="mt-12 p-6 md:p-8 rounded-2xl bg-mint-light border border-teal-primary/15 text-center">
            <div className="inline-flex items-center gap-2 text-teal-primary font-semibold mb-3">
              <MapPin className="w-5 h-5" />
              <span>Serving Patients Across Thanjavur &amp; Surrounding Districts</span>
            </div>
            <p className="text-sm md:text-base text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Conveniently located on Manojipatti Road, Thanjavur — easily accessible for patients searching near{' '}
              {serviceAreas.join(', ')}.
            </p>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
