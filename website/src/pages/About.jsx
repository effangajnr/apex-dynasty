import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  MdSchool, MdPeople, MdEmojiEvents, MdStar,
  MdCheckCircle, MdArrowForward, MdVisibility,
  MdFavorite, MdLightbulb, MdShield, MdPublic,
  MdFormatQuote,
} from 'react-icons/md'

const coreValues = [
  { letter: 'A', word: 'Achievable',                    desc: 'We set goals that are within reach and work tirelessly to accomplish them.'         },
  { letter: 'P', word: 'Perseverance',                  desc: 'We push through challenges with resilience and never give up on our dreams.'         },
  { letter: 'E', word: 'Excellence',                    desc: 'We pursue the highest standards in academics, character, and every area of life.'    },
  { letter: 'X', word: 'Xray',                          desc: 'We look beyond the surface — examining ideas deeply and thinking critically.'         },
  { letter: 'D', word: 'Determination & Discipline',    desc: 'We stay focused and maintain the discipline required to achieve greatness.'           },
  { letter: 'Y', word: 'Yearning',                      desc: 'We cultivate a deep hunger for knowledge, growth, and continuous improvement.'        },
  { letter: 'N', word: 'Nurturing',                     desc: 'We care for and develop the whole child — academically, socially, and emotionally.'   },
  { letter: 'A', word: 'Ambitious',                     desc: 'We dream big and inspire our students to reach for extraordinary heights.'            },
  { letter: 'S', word: 'Self Discovery & Successful',   desc: 'We help students discover their unique gifts and build pathways to lasting success.'   },
  { letter: 'T', word: 'Team Work & Tolerance',         desc: 'We work together, respect differences, and celebrate the strength of unity.'          },
  { letter: 'Y', word: 'Yielding',                      desc: 'We remain humble, open to learning, and willing to grow every single day.'            },
]

const team = [
  { name: 'Dr. Emmanuel Okafor', role: 'Group Director',             initial: 'E', color: 'bg-primary'     },
  { name: 'Mrs Amaka Okonkwo',   role: 'Head, Nursery & Primary',    initial: 'A', color: 'bg-accent'      },
  { name: 'Mr Chidi Okeke',      role: 'Head, International High',   initial: 'C', color: 'bg-emerald-600' },
  { name: 'Mrs Ngozi Obi',       role: 'Director of Administration', initial: 'N', color: 'bg-indigo-600'  },
]

export default function About() {
  return (
    <div>

    {/* ── Hero with BG Image ── */}
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
    <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80)` }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary/90" />
    <div className="relative z-10 max-w-[1200px] mx-auto px-8 lg:px-12 py-32 w-full">
        <div className="text-center max-w-3xl mx-auto">
        <span className="inline-block bg-accent text-white px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6">
            Apex Dynasty Schools
        </span>
        <h1 className="text-5xl lg:text-6xl text-white mb-6 leading-tight">
            About Us
        </h1>
        <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Two schools, one vision — raising exceptional children who will shape the future of Nigeria and the world.
        </p>
        </div>
    </div>
    </section>


      {/* ── Our Story ── */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge">Our Story</span>
              <h2 className="text-4xl text-primary mb-6">Built on a Dream of Excellence</h2>
              <p className="text-gray-500 leading-relaxed mb-5">
                Apex Dynasty Schools was founded in 2010 with a simple but powerful vision: to create a school where every child is seen, heard, and given the tools to succeed. What started as a small nursery in Lagos has grown into a group of two thriving institutions serving hundreds of families.
              </p>
              <p className="text-gray-500 leading-relaxed mb-5">
                Over the years, our students have consistently excelled in external examinations, sports competitions, and national talent contests. We have produced engineers, doctors, lawyers, entrepreneurs, and leaders who continue to make us proud.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Today, Apex Dynasty Schools stands as one of Lagos's most trusted educational institutions — not just because of our results, but because of the values we instill in every child who walks through our gates.
              </p>
              <Link to="/admissions"
                className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-semibold hover:bg-accent-light hover:-translate-y-0.5 transition-all shadow-lg">
                Join Our Family <MdArrowForward size={20} />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: '2010', label: 'Year Founded',      icon: MdSchool,      color: 'bg-primary/10 text-primary'    },
                { value: '500+', label: 'Students Enrolled', icon: MdPeople,      color: 'bg-accent/10 text-accent'      },
                { value: '100%', label: 'Commitment',        icon: MdFavorite,    color: 'bg-emerald-50 text-emerald-600' },
                { value: '15+',  label: 'Years of Impact',   icon: MdEmojiEvents, color: 'bg-indigo-50 text-indigo-600'  },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-sm p-8 text-center hover:shadow-md transition-all hover:-translate-y-1">
                  <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center mx-auto mb-4`}>
                    <s.icon size={28} />
                  </div>
                  <div className="text-3xl font-extrabold text-gray-800 font-sans mb-1">{s.value}</div>
                  <div className="text-sm text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Founder's Message ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          <div className="text-center mb-16">
            <span className="badge">Founder's Message</span>
            <h2 className="text-4xl text-primary mb-4">A Word From Our Founder</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Founder Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80"
                  alt="Founder"
                  className="w-full h-[500px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-white text-xl font-display mb-1">Dr. Emmanuel Okafor</h3>
                  <p className="text-white/80 text-sm">Founder & Group Director</p>
                </div>
              </div>
              {/* Accent card */}
              <div className="absolute -bottom-6 -right-6 bg-accent text-white rounded-2xl p-6 shadow-xl">
                <div className="text-3xl font-extrabold font-sans">15+</div>
                <div className="text-sm text-white/90">Years of Impact</div>
              </div>
            </div>

            {/* Message */}
            <div className="relative">
              <MdFormatQuote size={80} className="text-accent/15 absolute -top-4 -left-4" />
              <div className="relative z-10">
                <p className="text-gray-600 leading-relaxed text-lg italic mb-6">
                  "When I founded Apex Dynasty Schools in 2010, I had one dream — to build a place where every Nigerian child could access the kind of education that unlocks their God-given potential. A place where excellence is not just expected, it is cultivated."
                </p>
                <p className="text-gray-500 leading-relaxed mb-6">
                  "Over the past 15 years, I have watched hundreds of children walk through our gates uncertain, and walk out confident leaders, scholars, and change-makers. That transformation is what drives us every single day."
                </p>
                <p className="text-gray-500 leading-relaxed mb-8">
                  "At Apex Dynasty, we do not just teach subjects. We teach children how to think, how to persevere, how to lead, and how to serve. Our acronym APEXDYNASTY captures everything we stand for — values that we inscribe not just in our curriculum, but in the hearts of our students."
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl font-display flex-shrink-0">
                    E
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Dr. Emmanuel Okafor</div>
                    <div className="text-gray-400 text-sm">Founder & Group Director, Apex Dynasty Schools</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* ── Core Values — APEXDYNASTY ── */}
<section className="py-24 bg-primary relative overflow-hidden">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(245,166,35,0.08),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.03),transparent_40%)]" />
  <div className="max-w-[1200px] mx-auto px-8 lg:px-12 relative z-10">
    <div className="text-center mb-16">
      <span className="inline-block bg-accent text-white px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4">
        Our DNA
      </span>
      <h2 className="text-4xl text-white mb-4">Our Core Values</h2>
      <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
        Every letter of <span className="text-accent font-bold">APEXDYNASTY</span> represents a value we live by — inscribed not just in our walls, but in the hearts of every student.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {coreValues.map((v, i) => (
        <div
          key={i}
          className="flex items-start gap-5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/30 rounded-2xl p-6 transition-all group cursor-default"
        >
          {/* Letter */}
          <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0 text-white text-xl font-extrabold font-sans group-hover:scale-110 transition-transform">
            {v.letter}
          </div>
          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold font-sans text-base mb-1">{v.word}</h3>
            <p className="text-white/60 text-xs leading-relaxed">{v.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* ── Mission & Vision ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          <div className="text-center mb-16">
            <span className="badge">Purpose & Direction</span>
            <h2 className="text-4xl text-primary mb-4">Mission & Vision</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
              Everything we do is guided by a clear sense of purpose and a deep commitment to our students.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Mission */}
            <div className="bg-primary rounded-2xl p-10 relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-white/5" />
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mb-6 relative z-10">
                <MdFavorite size={28} className="text-accent" />
              </div>
              <h3 className="text-white text-2xl mb-4 relative z-10">Our Mission</h3>
              <p className="text-white/80 leading-relaxed relative z-10">
                To provide a world-class, affordable education that empowers every child with knowledge, skills, and values needed to thrive in a rapidly changing world — from nursery through secondary school.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-accent rounded-2xl p-10 relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-white/10" />
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-6 relative z-10">
                <MdVisibility size={28} className="text-white" />
              </div>
              <h3 className="text-white text-2xl mb-4 relative z-10">Our Vision</h3>
              <p className="text-white/90 leading-relaxed relative z-10">
                To be the most impactful school group in Nigeria — known not just for academic excellence but for producing graduates of strong character, critical thinking, and a heart for service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Two Schools ── */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          <div className="text-center mb-16">
            <span className="badge">Our Institutions</span>
            <h2 className="text-4xl text-primary mb-4">Two Schools, One Standard</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
              Each school is uniquely designed for its age group while sharing the same Apex Dynasty values and standards.
            </p>
          </div>

          {/* School 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="bg-gradient-to-br from-accent to-amber-500 rounded-2xl p-12 relative overflow-hidden order-2 lg:order-1">
              <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10" />
              <div className="absolute -left-4 -bottom-4 w-24 h-24 rounded-full bg-white/5" />
              <MdSchool size={64} className="text-white/90 mb-5 relative z-10" />
              <h3 className="text-white text-2xl mb-2 relative z-10">Nursery & Primary School</h3>
              <p className="text-white/70 text-sm font-semibold mb-6 relative z-10">ADNPS — Ages 3 to 12</p>
              <div className="grid grid-cols-2 gap-3 relative z-10">
                {['Nursery 1 & 2', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'].map((l, i) => (
                  <div key={i} className="flex items-center gap-2 text-white text-sm">
                    <MdCheckCircle size={15} /> {l}
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="badge">Nursery & Primary</span>
              <h3 className="text-3xl text-primary mb-5">Where Learning Begins</h3>
              <p className="text-gray-500 leading-relaxed mb-4">
                Our Nursery & Primary School provides a warm, stimulating environment where children develop their love for learning. From their very first day in Nursery 1 to their graduation from Primary 6, every child receives personalized attention and care.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Our curriculum blends the Nigerian national curriculum with modern pedagogical approaches — ensuring children are both locally rooted and globally competitive.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  'Small class sizes for personal attention',
                  'Qualified and experienced teachers',
                  'Safe and stimulating learning environment',
                  'Strong foundation in literacy and numeracy',
                  'Regular parent-teacher communication',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-700 text-sm">
                    <MdCheckCircle size={18} className="text-accent flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* School 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge">International High School</span>
              <h3 className="text-3xl text-primary mb-5">Where Leaders Are Made</h3>
              <p className="text-gray-500 leading-relaxed mb-4">
                Apex Dynasty International High School prepares students for success in WAEC, NECO, and beyond. Our rigorous academic programme is complemented by a rich co-curricular offering that develops the whole child.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                With dedicated science laboratories, a well-stocked library, and experienced subject specialists, our students are well-prepared for university and professional life.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  'Excellent WAEC & NECO results',
                  'Science, Arts and Commercial classes',
                  'Well-equipped science laboratories',
                  'Debate, drama and sports clubs',
                  'University & career counselling',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-700 text-sm">
                    <MdCheckCircle size={18} className="text-primary flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary to-primary-light rounded-2xl p-12 relative overflow-hidden">
              <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/5" />
              <div className="absolute -left-4 -bottom-4 w-24 h-24 rounded-full bg-white/5" />
              <MdEmojiEvents size={64} className="text-white/90 mb-5 relative z-10" />
              <h3 className="text-white text-2xl mb-2 relative z-10">International High School</h3>
              <p className="text-white/70 text-sm font-semibold mb-6 relative z-10">ADIHS — Ages 12 to 18</p>
              <div className="grid grid-cols-2 gap-3 relative z-10">
                {['JSS 1', 'JSS 2', 'JSS 3', 'SSS 1', 'SSS 2', 'SSS 3'].map((l, i) => (
                  <div key={i} className="flex items-center gap-2 text-white text-sm">
                    <MdCheckCircle size={15} className="text-accent" /> {l}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership Team ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          <div className="text-center mb-16">
            <span className="badge">Our Team</span>
            <h2 className="text-4xl text-primary mb-4">Meet Our Leadership</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
              Experienced educators and administrators dedicated to the success of every student.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm p-8 text-center hover:shadow-md transition-all hover:-translate-y-1">
                <div className={`w-20 h-20 rounded-full ${t.color} flex items-center justify-center mx-auto mb-5 text-white text-2xl font-bold font-display`}>
                  {t.initial}
                </div>
                <h4 className="text-gray-800 font-semibold font-sans text-sm mb-1">{t.name}</h4>
                <p className="text-gray-500 text-xs">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-br from-primary to-primary-light py-24 px-8 lg:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.05),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <MdSchool size={60} className="text-accent mx-auto mb-6" />
          <h2 className="text-4xl lg:text-5xl text-white mb-5">Be Part of Our Story</h2>
          <p className="text-white/80 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
            Join hundreds of families who have trusted Apex Dynasty Schools with the most important investment — their children's future.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/admissions"
              className="inline-flex items-center gap-2 bg-accent text-white px-10 py-4 rounded-xl font-bold text-base hover:bg-accent-light hover:-translate-y-0.5 transition-all shadow-lg">
              Apply Now <MdArrowForward size={20} />
            </Link>
            <Link to="/contact"
              className="inline-flex items-center gap-2 bg-transparent text-white px-10 py-4 rounded-xl font-semibold text-base border-2 border-white/40 hover:bg-white/10 transition-all">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}