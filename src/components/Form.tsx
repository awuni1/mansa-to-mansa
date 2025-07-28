'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function BecomeMemberForm() {
  type MemberFormData = {
    name: string;
    email: string;
    phone: string;
    country: string;
    city: string;
    linkedin?: string;
    membershipType: string;
    gender: string;
    experience?: string;
    areaOfExpertise?: string;
    school?: string;
    level?: string;
    occupation?: string;
    jobtitle?: string;
    industry?: string;
    major?: string;
  };

  const [formData, setFormData] = useState<MemberFormData>({
    name: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    linkedin: '',
    membershipType: '',
    gender: '',
    experience: '',
    areaOfExpertise: '',
    school: '',
    level: '',
    occupation: '',
    jobtitle: '',
    industry: '',
    major: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    const submissionData = Object.fromEntries(
      Object.entries(formData).filter(([_, v]) => v !== '' && v !== undefined)
    );

    const { error } = await supabase.from('members').insert([submissionData]);

    if (error) {
      console.error(error);
      setError('Something went wrong. Please try again.');
    } else {
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        country: '',
        city: '',
        linkedin: '',
        membershipType: '',
        gender: '',
        experience: '',
        areaOfExpertise: '',
        school: '',
        level: '',
        occupation: '',
        jobtitle: '',
        industry: '',
        major: '',
      });
    }

    setLoading(false);
  };

  return (
    <main className="flex justify-center items-center py-10 px-4">
      <div className="dark:bg-[#111827] bg-white p-6 sm:p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="dark:text-white text-black text-center text-2xl font-semibold mb-6">
          Become a <span className="text-[#7C72FF]">member</span>
        </h1>

        {success && (
          <div className="mb-4 text-center">
            <p className="text-green-500">🎉 Form submitted successfully!</p>
            <p className="text-white mt-2">Join our WhatsApp community to stay connected:</p>
            <a
              href="https://chat.whatsapp.com/IhusxmHPhHuCjMWZrbSr2K?mode=ac_t"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition"
            >
              Join WhatsApp Group
            </a>
          </div>
        )}

        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: 'name', placeholder: 'Enter fullname' },
            { name: 'email', placeholder: 'Enter email', type: 'email' },
            { name: 'phone', placeholder: 'Enter number' },
            { name: 'country', placeholder: 'Enter country' },
            { name: 'city', placeholder: 'Enter city' },
            { name: 'linkedin', placeholder: 'LinkedIn profile link (optional)' },
          ].map((input) => (
            <input
              key={input.name}
              type={input.type || 'text'}
              name={input.name}
              placeholder={input.placeholder}
              value={formData[input.name as keyof MemberFormData] as string}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          ))}

          <div className="flex flex-col sm:flex-row gap-4">
            <select
              name="membershipType"
              value={formData.membershipType}
              onChange={handleChange}
              className="flex-1 px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Membership type</option>
              <option value="mentor">Mentor</option>
              <option value="student">Student</option>
              <option value="other">Other</option>
            </select>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="flex-1 px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Choose gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {formData.membershipType === 'mentor' && (
            <>
              <input
                type="text"
                name="industry"
                placeholder="Industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                name="jobtitle"
                placeholder="Job Title"
                value={formData.jobtitle}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                name="experience"
                placeholder="No. of years in role"
                value={formData.experience}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </>
          )}

          {formData.membershipType === 'student' && (
            <>
              <input
                type="text"
                name="school"
                placeholder="School name"
                value={formData.school}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                name="level"
                placeholder="Level (e.g. High School, University)"
                value={formData.level}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                name="major"
                placeholder="Major (e.g. Computer Science)"
                value={formData.major}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </>
          )}

          {formData.membershipType === 'other' && (
            <input
              type="text"
              name="occupation"
              placeholder="Your occupation"
              value={formData.occupation}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          )}

          <button
            type="submit"
            className="w-full bg-[#7C72FF] hover:bg-[#6B61E6] text-white py-2 rounded-md transition"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </main>
  );
}
