// Curated Indian Acts & Statutes for the Reference Modal
export const INDIAN_ACTS_DATA = [
  {
    id: 'constitution',
    shortTitle: 'Constitution of India',
    fullTitle: 'The Constitution of India (1950)',
    overview:
      'Supreme law of India guaranteeing Fundamental Rights (Part III, Articles 12–35) and constitutional remedies through the Supreme Court (Article 32) and High Courts (Article 226).',
    sections: [
      {
        code: 'Article 14',
        title: 'Right to Equality',
        summary: 'Guarantees equality before the law and equal protection of the laws within India; prohibits arbitrary state action.',
        sampleQuery: 'What are my rights under Article 14 against unfair discrimination?'
      },
      {
        code: 'Article 19(1)(a)',
        title: 'Freedom of Speech & Expression',
        summary: 'Protects free speech, press, and right to information (subject to reasonable restrictions under Article 19(2)).',
        sampleQuery: 'Explain freedom of speech and reasonable restrictions under Article 19'
      },
      {
        code: 'Article 21',
        title: 'Right to Life & Personal Liberty',
        summary: 'No person shall be deprived of life or personal liberty except according to procedure established by law. Includes privacy, dignity, speedy trial, and clean environment.',
        sampleQuery: 'What rights are protected under Article 21 of the Constitution?'
      },
      {
        code: 'Article 22',
        title: 'Protection Against Arrest & Detention',
        summary: 'Right to be informed of grounds of arrest, right to consult a legal practitioner, and mandatory production before a Magistrate within 24 hours.',
        sampleQuery: 'What are my legal rights if police arrest or detain me?'
      },
      {
        code: 'Article 32 & 226',
        title: 'Constitutional Remedies (Writs)',
        summary: 'Empowers citizens to directly approach the Supreme Court (Art 32) or High Court (Art 226) via Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.',
        sampleQuery: 'How can I file a writ petition under Article 32 or 226?'
      },
      {
        code: 'Article 39A & RTI',
        title: 'Free Legal Aid & RTI Act 2005',
        summary: 'Article 39A mandates free legal aid for indigent citizens via NALSA (Helpline 15100). RTI Act 2005 operationalizes transparency from public authorities.',
        sampleQuery: 'How do I get free legal aid or file an RTI application?'
      }
    ]
  },
  {
    id: 'bns',
    shortTitle: 'BNS & BNSS 2023',
    fullTitle: 'Bharatiya Nyaya Sanhita (BNS) & BNSS 2023',
    overview:
      'Effective July 1, 2024, BNS 2023 replaced the Indian Penal Code (IPC 1860), and BNSS 2023 replaced the CrPC 1973, introducing Zero FIR, e-FIR, time-bound trials, and new cyber/snatching provisions.',
    sections: [
      {
        code: 'Section 173 BNSS',
        title: 'Zero FIR & e-FIR Registration (ex-CrPC 154)',
        summary: 'Police must register a cognizable offence FIR regardless of territorial jurisdiction (Zero FIR) and accept electronic complaints (e-FIR).',
        sampleQuery: 'Police refused to file my FIR citing jurisdiction. What can I do?'
      },
      {
        code: 'Section 356 BNS',
        title: 'Defamation (ex-IPC 499/500)',
        summary: 'Covers spoken, written, or electronic defamation harming reputation; punishable with simple imprisonment up to 2 years, fine, or community service.',
        sampleQuery: 'Someone posted false defamatory statements about me online under Section 356 BNS'
      },
      {
        code: 'Section 304 BNS',
        title: 'Snatching (New BNS Provision)',
        summary: 'Specifically criminalizes sudden, forcible seizure of movable property (phones, chains, bags) with imprisonment up to 3 years and fine.',
        sampleQuery: 'My phone was snatched in public. Which BNS section applies?'
      },
      {
        code: 'Section 318 BNS',
        title: 'Cheating & Dishonest Inducement (ex-IPC 420)',
        summary: 'Covers fraudulent deception to induce delivery of property or money, punishable up to 3–7 years depending on severity.',
        sampleQuery: 'Someone cheated me of money in a fake job offer. How does Section 318 BNS apply?'
      },
      {
        code: 'Section 351 BNS',
        title: 'Criminal Intimidation (ex-IPC 506)',
        summary: 'Threatening any person with injury to person, reputation, or property to cause alarm or compel an unlawful act.',
        sampleQuery: 'Someone is threatening and intimidating me via messages'
      },
      {
        code: 'Sections 34–44 BNS',
        title: 'Right of Private Defense (ex-IPC 96–106)',
        summary: 'Every person has a right to defend their own body or property (and that of others) against unlawful aggression using proportionate force.',
        sampleQuery: 'When can a citizen legally exercise right of private self-defense under BNS?'
      }
    ]
  },
  {
    id: 'consumer',
    shortTitle: 'Consumer Act 2019',
    fullTitle: 'Consumer Protection Act, 2019 & E-Commerce Rules',
    overview:
      'Protects buyers against defective goods, deficient services, unfair trade practices, and misleading advertisements. Supports online filing via E-Daakhil / e-Jagriti and helpline 1915.',
    sections: [
      {
        code: 'Section 2(9) CPA',
        title: 'Six Statutory Consumer Rights',
        summary: 'Right to safety, right to be informed, right to choose, right to be heard, right to seek redressal, and right to consumer awareness.',
        sampleQuery: 'What are my consumer rights for a defective product or poor service?'
      },
      {
        code: 'Section 34–58 CPA',
        title: 'Three-Tier Consumer Commissions & Jurisdiction',
        summary: 'District Commission (up to ₹50 lakh), State Commission (₹50 lakh–₹2 crore), National Commission (above ₹2 crore). Can be filed where the consumer resides!',
        sampleQuery: 'How do I file a complaint in Consumer Forum via E-Daakhil?'
      },
      {
        code: 'E-Commerce Rules 2020',
        title: 'Online Shopping & Marketplace Accountability',
        summary: 'E-commerce platforms must display seller details, country of origin, total price, clear refund/return policy, and appoint a Grievance Officer.',
        sampleQuery: 'An e-commerce website delivered a damaged item and refused refund'
      },
      {
        code: 'Section 82–87 CPA',
        title: 'Product Liability Action',
        summary: 'Manufacturers, service providers, and sellers are strictly liable to compensate consumers for harm caused by defective products.',
        sampleQuery: 'Can I claim compensation for harm caused by a defective appliance?'
      }
    ]
  },
  {
    id: 'itact',
    shortTitle: 'IT Act 2000',
    fullTitle: 'Information Technology Act, 2000 (Amended 2008) & Cyber Rules',
    overview:
      'Governs electronic commerce, digital signatures, and cyber offences in India. Financial cyber fraud should be reported immediately to 1930 and cybercrime.gov.in.',
    sections: [
      {
        code: 'Section 66C IT Act',
        title: 'Identity Theft',
        summary: 'Fraudulent or dishonest use of another person’s electronic signature, password, Aadhaar/PAN, or unique identification feature (up to 3 years + ₹1 lakh fine).',
        sampleQuery: 'Someone stole my Aadhaar/password and misused my identity online'
      },
      {
        code: 'Section 66D IT Act',
        title: 'Cheating by Personation (Cyber Fraud / Phishing)',
        summary: 'Using any communication device or computer resource to cheat by impersonating someone (fake customer care, UPI/KYC scams, sextortion).',
        sampleQuery: 'I lost money in a UPI phishing scam. How do I recover it?'
      },
      {
        code: 'Section 66E IT Act',
        title: 'Violation of Bodily Privacy',
        summary: 'Intentionally capturing, publishing, or transmitting images of a private area of any person without consent (up to 3 years / ₹2 lakh fine).',
        sampleQuery: 'Someone is threatening to leak private photos without consent'
      },
      {
        code: 'Section 67 & 67A',
        title: 'Publishing Obscene or Sexually Explicit Material',
        summary: 'Criminalizes transmission or publication of obscene or sexually explicit electronic content; non-consensual intimate image sharing is strictly actionable.',
        sampleQuery: 'How to report online harassment and non-consensual photo sharing?'
      },
      {
        code: 'Section 43 & 43A',
        title: 'Unauthorized Access & Data Compensation',
        summary: 'Provides civil compensation for unauthorized hacking, virus injection, data theft, or corporate negligence in protecting sensitive personal data.',
        sampleQuery: 'My social media or email account was hacked. What are my legal remedies?'
      }
    ]
  },
  {
    id: 'property',
    shortTitle: 'Rent & Property',
    fullTitle: 'Transfer of Property Act 1882, Model Tenancy Act & RERA',
    overview:
      'Regulates leases, security deposits, eviction safeguards, and real estate buyer protections across India alongside State Rent Control Acts.',
    sections: [
      {
        code: 'Section 106–111 TPA',
        title: 'Lease Duration, Notice & Termination',
        summary: 'Month-to-month residential leases require 15 days written notice (unless contract specifies otherwise). Protects tenants from arbitrary overnight eviction.',
        sampleQuery: 'My landlord is forcing me to vacate immediately without notice'
      },
      {
        code: 'Section 108 TPA',
        title: 'Rights & Liabilities of Lessor and Lessee',
        summary: 'Landlord must ensure quiet possession and disclose material defects; tenant must pay rent on time and return premises in reasonable condition (normal wear & tear excluded).',
        sampleQuery: 'My landlord is refusing to return my rental security deposit'
      },
      {
        code: 'Model Tenancy Act 2021',
        title: 'Security Deposit Cap & Rent Authority',
        summary: 'Recommends capping residential security deposit at 2 months’ rent, mandates written tenancy agreements, and prohibits cutting off essential utilities like water/electricity.',
        sampleQuery: 'Landlord cut off electricity and water to force eviction. Is this illegal?'
      },
      {
        code: 'RERA Act 2016',
        title: 'Homebuyer Protection & Builder Delay',
        summary: 'Real Estate (Regulation and Development) Act protects flat buyers against delayed possession, structural defects (5-year warranty), and misleading floor plans.',
        sampleQuery: 'Builder delayed flat possession by 2 years. What can I do under RERA?'
      }
    ]
  }
];
