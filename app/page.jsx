"use client";
import React from 'react';

export default function Page() {
  const [scrolled, setScrolled] = React.useState(false);
  const [formData, setFormData] = React.useState({"name": "", "email": "", "message": ""});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const { submitForm } = await import('../lib/supabase');
      await submitForm(formData);
      setSubmitStatus('success');
      setFormData({"name": "", "email": "", "message": ""});
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 transition-all ${scrolled ? 'py-3 shadow-lg' : 'py-4'}`} 
           style={{background: '#0f172add', borderBottom: '1px solid #6366f133'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{color: '#6366f1'}}>
            Schooling
          </h1>
          <button className="px-6 py-2 rounded-lg font-semibold hover:scale-105 transition"
                  style={{background: '#6366f1'}}>
            Get Started
          </button>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 50% 50%, #6366f1 0%, transparent 50%)'}}>
        </div>
      </div>
      <div className="relative z-10">
        <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
          Welcome to Schooling: Your Gateway to Education and Community
        </h1>
        <p className="text-2xl opacity-90 mb-10 max-w-3xl mx-auto">
          Stay informed, inspired, and connected with the latest updates, activities, and achievements of our vibrant school community. Whether you're a parent, student, or teacher, Schooling is here to celebrate the joy of learning and ensure you never miss a moment.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="px-10 py-4 text-xl font-bold rounded-xl hover:scale-105 transition shadow-lg" 
                  style={{background: '#6366f1'}}>
            Get Started
          </button>
          <button className="px-10 py-4 text-xl font-semibold rounded-xl border-2 hover:scale-105 transition" 
                  style={{borderColor: '#6366f1'}}>
            Learn More
          </button>
        </div>
      </div>
    </section>
<section className="py-24 max-w-7xl mx-auto px-6">
      <h2 className="text-5xl font-bold text-center mb-4">Features</h2>
      <p className="text-center opacity-70 mb-12 text-lg">Everything you need to succeed</p>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="rounded-xl p-8 hover:scale-105 transition shadow-lg" 
               style={{background: '#0f172a', border: '1px solid #6366f133'}}>
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-2xl font-bold mb-3">📢 Real-Time Announcements</h3>
          <p className="opacity-80">Stay updated with important school news, holiday notifications, schedule changes, and reminders—all in one convenient place. Never miss an update again with instant access to the latest information.</p>
        </div>
<div className="rounded-xl p-8 hover:scale-105 transition shadow-lg" 
               style={{background: '#0f172a', border: '1px solid #6366f133'}}>
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-2xl font-bold mb-3">📅 Interactive Events Calendar</h3>
          <p className="opacity-80">Plan ahead with our dynamic event calendar. Color-coded and easy-to-navigate, it provides a clear overview of upcoming school events, extracurricular activities, and important dates.</p>
        </div>
<div className="rounded-xl p-8 hover:scale-105 transition shadow-lg" 
               style={{background: '#0f172a', border: '1px solid #6366f133'}}>
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-2xl font-bold mb-3">🎉 Achievements Spotlight</h3>
          <p className="opacity-80">Celebrate the accomplishments of our students and staff! Our dedicated section highlights awards, milestones, and moments that make our school community proud.</p>
        </div>
<div className="rounded-xl p-8 hover:scale-105 transition shadow-lg" 
               style={{background: '#0f172a', border: '1px solid #6366f133'}}>
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-2xl font-bold mb-3">🖼️ Student Life Gallery</h3>
          <p className="opacity-80">Experience school life through our vibrant photo and video gallery. From classroom activities to sports events, get a visual glimpse of the joy and energy of our school community.</p>
        </div>
<div className="rounded-xl p-8 hover:scale-105 transition shadow-lg" 
               style={{background: '#0f172a', border: '1px solid #6366f133'}}>
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-2xl font-bold mb-3">🔍 Easy-to-Use Search Bar</h3>
          <p className="opacity-80">Find exactly what you’re looking for with our intuitive search feature. Quickly locate updates, past announcements, or archived materials without the hassle.</p>
        </div>
<div className="rounded-xl p-8 hover:scale-105 transition shadow-lg" 
               style={{background: '#0f172a', border: '1px solid #6366f133'}}>
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-2xl font-bold mb-3">📱 Mobile-Friendly Design</h3>
          <p className="opacity-80">Our responsive design ensures that you can access the website seamlessly from your phone, tablet, or desktop. Stay connected to Schooling anytime, anywhere.</p>
        </div>
<div className="rounded-xl p-8 hover:scale-105 transition shadow-lg" 
               style={{background: '#0f172a', border: '1px solid #6366f133'}}>
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-2xl font-bold mb-3">🛠️ Admin-Friendly Management</h3>
          <p className="opacity-80">Built with school administrators in mind, the website makes it easy to update announcements, upload images, and manage content effortlessly.</p>
        </div>
<div className="rounded-xl p-8 hover:scale-105 transition shadow-lg" 
               style={{background: '#0f172a', border: '1px solid #6366f133'}}>
          <div className="text-5xl mb-4">✨</div>
          <h3 className="text-2xl font-bold mb-3">🌈 Inclusive and Accessible</h3>
          <p className="opacity-80">Designed to meet WCAG standards, Schooling ensures an inclusive experience for all users, including those with disabilities, with tools like adjustable text size and screen reader compatibility.</p>
        </div>
      </div>
    </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">Let's start a conversation</p>
          <div className="rounded-2xl p-10 shadow-2xl" 
               style={{background: '#0f172a', 
                       border: '1px solid #6366f133'}}>
            <form onSubmit={{handleSubmit}} className="space-y-6">
      <div>
              <label className="block mb-2 font-semibold">Name *</label>
              <input 
                type="text"
                name="name"
                required
                value={{formData.name}}
                onChange={{handleChange}}
                className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-20 border focus:border-opacity-100 transition"
                style={{borderColor: '#6366f155'}}
                placeholder="Your name"
              />
            </div>
<div>
              <label className="block mb-2 font-semibold">Email *</label>
              <input 
                type="email"
                name="email"
                required
                value={{formData.email}}
                onChange={{handleChange}}
                className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-20 border focus:border-opacity-100 transition"
                style={{borderColor: '#6366f155'}}
                placeholder="you@example.com"
              />
            </div>
<div>
              <label className="block mb-2 font-semibold">Message *</label>
              <textarea 
                name="message"
                required
                value={{formData.message}}
                onChange={{handleChange}}
                rows="4"
                className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-20 border focus:border-opacity-100 transition"
                style={{borderColor: '#6366f155'}}
                placeholder="Tell us more..."
              />
            </div>
      
      {{submitStatus === 'success' && (
        <div className="rounded-lg p-4 text-center font-semibold" 
             style={{background: '#10b981', color: 'white'}}>
          ✓ Message sent successfully!
        </div>
      )}}
      
      {{submitStatus === 'error' && (
        <div className="rounded-lg p-4 text-center font-semibold" 
             style={{background: '#ef4444', color: 'white'}}>
          ✗ Error. Please try again.
        </div>
      )}}
      
      <button 
        type="submit" 
        disabled={{isSubmitting}}
        className="w-full rounded-lg px-8 py-4 font-bold disabled:opacity-50 hover:scale-105 transition"
        style={{background: '#6366f1'}}>
        {{isSubmitting ? 'Submitting...' : 'Submit'}}
      </button>
    </form>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t" style={{borderColor: '#6366f133'}}>
        <div className="max-w-6xl mx-auto px-6 text-center opacity-70">
          <p>© 2024 Schooling • Powered by AI</p>
        </div>
      </footer>
    </div>
  );
}