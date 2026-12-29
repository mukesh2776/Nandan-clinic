export default function StructuredData() {
  const baseUrl = 'https://www.nandanrehab.life';

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MedicalClinic', 'MedicalOrganization', 'LocalBusiness'],
        '@id': `${baseUrl}/#clinic`,
        name: 'NandaN Robotic Rehabilitation Centre & Dr. Bala Dental Clinic',
        alternateName: [
          'NandaN Robotic Rehabilitation Centre',
          'NandaN Pain Clinic & Artificial Limb Centre',
          'Dr. Bala Dental Clinic',
        ],
        description:
          'Comprehensive pain clinic, PMR specialist centre, orthopaedic & neurological rehabilitation, in-house artificial limb centre (prosthetic and orthotic centre for custom prosthesis and orthosis), and dental surgeon clinic in Thanjavur.',
        url: baseUrl,
        telephone: '+917395811646',
        image: `${baseUrl}/images/logo.jpg`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '27, Vallalar Nagar 3rd Street Corner, Manojipatti Road',
          addressLocality: 'Thanjavur',
          addressRegion: 'Tamil Nadu',
          postalCode: '613004',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 10.7867,
          longitude: 79.1378,
        },
        areaServed: [
          { '@type': 'City', name: 'Thanjavur' },
          { '@type': 'Place', name: 'Vallalar Nagar, Thanjavur' },
          { '@type': 'Place', name: 'Manojipatti, Thanjavur' },
          { '@type': 'City', name: 'Kumbakonam' },
          { '@type': 'City', name: 'Pudukkottai' },
          { '@type': 'City', name: 'Mannargudi' },
          { '@type': 'City', name: 'Pattukkottai' },
          { '@type': 'City', name: 'Tiruvarur' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '13:30',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '18:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '15:00',
            closes: '21:00',
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Rehabilitation, Pain, Prosthetic & Dental Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Pain Clinic & Pain Management',
                description: 'Specialist treatment for chronic back pain, neck pain, joint pain, arthritis, sciatica, and nerve pain.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalTherapy',
                name: 'PMR Specialist & Physiatrist Consultation',
                description: 'Physical Medicine and Rehabilitation (PMR) assessment, orthopaedic rehabilitation, and neurological rehabilitation.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalTherapy',
                name: 'Neurological & Orthopaedic Rehabilitation',
                description: 'Stroke, spinal cord injury, traumatic brain injury, cerebral palsy, joint replacement, and sports injury rehabilitation.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalTherapy',
                name: 'Artificial Limb Centre — Prosthetic and Orthotic Centre',
                description: 'In-house fabrication of custom artificial limbs (prosthesis) and orthotic braces/calipers (orthosis, AFO, KAFO, splints).',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'MedicalProcedure',
                name: 'Dentist & Dental Surgeon Care',
                description: 'Dental implants, orthodontics (braces & clear aligners), root canal treatment, wisdom tooth surgery, and cosmetic dentistry.',
              },
            },
          ],
        },
        department: [
          {
            '@type': 'MedicalClinic',
            name: 'Department of Physical Medicine & Rehabilitation (PMR), Pain Clinic & Artificial Limb Centre',
            description:
              'Led by PMR Specialist Dr. D. Balamurali. Offers pain management, orthopaedic and neurological rehabilitation, robotic gait training, physiotherapy, and an in-house prosthetic and orthotic centre for custom prosthesis and orthosis.',
            medicalSpecialty: ['PhysicalMedicine', 'PainManagement', 'Neurologic', 'Orthopedic'],
            telephone: '+917395811646',
          },
          {
            '@type': 'Dentist',
            name: 'Dr. Bala Dental Clinic',
            description:
              'Led by Dental Surgeon Dr. G. Yasothai. Comprehensive dental care including dental implants, orthodontics (braces), root canal treatment, teeth whitening, and general dental surgery.',
            medicalSpecialty: 'Dentistry',
            telephone: '+919787818833',
          },
        ],
        sameAs: ['https://www.facebook.com/share/19CBxXCYto/'],
        hasMap: 'https://maps.app.goo.gl/cBXrAcy7vLk93ms97?g_st=aw',
      },
      {
        '@type': 'Physician',
        '@id': `${baseUrl}/#dr-balamurali`,
        name: 'Dr. D. Balamurali',
        jobTitle: 'Consultant Physiatrist, PMR Specialist & Pain Physician',
        medicalSpecialty: ['PhysicalMedicine', 'PainManagement'],
        description:
          'First Physiatrist (PMR Specialist) in and from Thanjavur. MBBS, D.PMR, FIPM. Specialist in pain management, orthopaedic and neurological rehabilitation, robotic gait training, and prosthetic & orthotic care.',
        knowsAbout: [
          'Physical Medicine and Rehabilitation (PMR)',
          'Pain Clinic & Pain Management',
          'Orthopaedic Rehabilitation',
          'Neurological Rehabilitation',
          'Prosthesis & Artificial Limbs',
          'Orthosis & Calipers',
          'Stroke & Spinal Cord Injury Rehabilitation',
        ],
        image: `${baseUrl}/images/doctors/dr-balamurali.jpeg`,
        worksFor: { '@id': `${baseUrl}/#clinic` },
      },
      {
        '@type': 'Dentist',
        '@id': `${baseUrl}/#dr-yasothai`,
        name: 'Dr. G. Yasothai',
        jobTitle: 'Dental Surgeon',
        medicalSpecialty: 'Dentistry',
        description:
          'Experienced Dentist and Dental Surgeon (BDS, MBA) with 18 years of clinical experience in dental implants, orthodontics, root canal treatment, and family dentistry in Thanjavur.',
        knowsAbout: [
          'Dental Surgery',
          'Dental Implants',
          'Orthodontics & Braces',
          'Root Canal Treatment',
          'Cosmetic & Pediatric Dentistry',
        ],
        image: `${baseUrl}/images/doctors/dr-yasothai.jpeg`,
        worksFor: { '@id': `${baseUrl}/#clinic` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Where can I find a Pain Clinic and PMR Specialist near me in Thanjavur?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'NandaN Robotic Rehabilitation Centre at 27, Vallalar Nagar 3rd Street Corner, Manojipatti Road, Thanjavur (613004) offers a dedicated Pain Clinic and Physical Medicine & Rehabilitation (PMR) consultations with Dr. D. Balamurali (MBBS, D.PMR, FIPM) for back, neck, joint, and nerve pain.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you have an Artificial Limb Centre for Prosthesis and Orthosis in Thanjavur?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Our in-house Artificial Limb Centre (Prosthetic and Orthotic Centre) operates from 10:00 AM to 6:00 PM, fabricating and fitting custom upper and lower limb prostheses, AFO/KAFO orthoses, splints, and diabetic footwear.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you treat orthopaedic and neurological rehabilitation cases?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Our PMR specialist and physiotherapy team treat both orthopaedic conditions (joint pain, arthritis, post-fracture and post-surgical rehab, sports injuries) and neurological conditions (stroke hemiplegia, spinal cord injury, traumatic brain injury, cerebral palsy, and gait disorders) using robotic gait training.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is a Dentist and Dental Surgeon available at the same clinic?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Dr. Bala Dental Clinic is located on-site and led by Dr. G. Yasothai (BDS, MBA), providing Dental Surgeon consultations, dental implants, orthodontics (braces & clear aligners), root canal treatment, wisdom tooth removal, and family dental care.',
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
