import { useEffect, useState } from 'react';
import styles from '../css/about.module.css';
import { companyInfo as dummyData } from '../data/aboutData';

interface TeamMember {
  name: string;
  role: string;
  img: string;
}

interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  founded: string;
  employees: number;
  location: string;
  contactEmail: string;
  contactPhone: string;
  services: string[];
  team: TeamMember[];
}

export default function AboutPage() {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);

  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setCompanyInfo(dummyData);
    }, 500);
  }, []);

  if (!companyInfo) return <div className={styles.page}>Loading...</div>;

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>{companyInfo.name}</h1>
          <p className={styles.tagline}>{companyInfo.tagline}</p>
          <p className={styles.description}>{companyInfo.description}</p>
        </div>
      </div>

      {/* Stats Section */}
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <h2>{companyInfo.founded}</h2>
          <p>Founded</p>
        </div>
        <div className={styles.statCard}>
          <h2>{companyInfo.employees}+</h2>
          <p>Employees</p>
        </div>
        <div className={styles.statCard}>
          <h2>{companyInfo.location}</h2>
          <p>Location</p>
        </div>
      </div>

      {/* Services Section */}
      <div className={styles.section}>
        <h2>Our Services</h2>
        <div className={styles.servicesGrid}>
          {companyInfo.services.map((service, index) => (
            <div className={styles.serviceCard} key={index}>
              <h3>{service}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className={styles.section}>
        <h2>Meet Our Team</h2>
        <div className={styles.teamGrid}>
          {companyInfo.team.map((member, index) => (
            <div className={styles.teamCard} key={index}>
              <img src={member.img} alt={member.name} />
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
