// 'use client';

// import { useState } from 'react';
// import { supabase } from '@/lib/supabase'; // adjust path if needed

// export default function BecomeMemberForm() {
//   type MemberFormData = {
//     name: string;
//     email: string;
//     phone: string;
//     country: string;
//     city: string;
//     linkedin?: string;
//     membershipType: string;
//     gender: string;
//     experience?: string;
//     areaOfExpertise?: string;
//     school?: string;
//     level?: string;
//     occupation?: string;
//   };

//   const [formData, setFormData] = useState<MemberFormData>({
//     name: '',
//     email: '',
//     phone: '',
//     country: '',
//     city: '',
//     linkedin: '',
//     membershipType: '',
//     gender: '',
//     experience: '',
//     areaOfExpertise: '',
//     school: '',
//     level: '',
//     occupation: '',
//   });

//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState('');

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setSuccess(false);

//     const submissionData = { ...formData };
//     Object.keys(submissionData).forEach((key) => {
//       if (
//         submissionData[key as keyof MemberFormData] === '' ||
//         submissionData[key as keyof MemberFormData] === undefined
//       ) {
//         delete submissionData[key as keyof MemberFormData];
//       }
//     });

//     const { error } = await supabase.from('members').insert([submissionData]);

//     if (error) {
//       console.error(error);
//       setError('Something went wrong. Please try again.');
//     } else {
//       setSuccess(true);
//       setFormData({
//         name: '',
//         email: '',
//         phone: '',
//         country: '',
//         city: '',
//         linkedin: '',
//         membershipType: '',
//         gender: '',
//         experience: '',
//         areaOfExpertise: '',
//         school: '',
//         level: '',
//         occupation: '',
//       });
//     }

//     setLoading(false);
//   };

//   return (
//     <main className="flex justify-center items-center absolute top-70 left-100 px-4">
//       <div className="bg-[#111827] p-8 rounded-lg shadow-lg max-w-md w-full">
//         <h1 className="text-white text-center text-2xl font-semibold mb-6">
//           Become a <span className="text-[#7C72FF]">member</span>
//         </h1>

//         {success && <p className="text-green-500 mb-4 text-center">Form submitted successfully!</p>}
//         {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             name="name"
//             placeholder="Enter fullname"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Enter email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//           />
//           <input
//             type="text"
//             name="phone"
//             placeholder="Enter number"
//             value={formData.phone}
//             onChange={handleChange}
//             className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//           />
//           <input
//             type="text"
//             name="country"
//             placeholder="Enter country"
//             value={formData.country}
//             onChange={handleChange}
//             className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//           />
//           <input
//             type="text"
//             name="city"
//             placeholder="Enter city"
//             value={formData.city}
//             onChange={handleChange}
//             className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//           />
//           <input
//             type="text"
//             name="linkedin"
//             placeholder="Enter LinkedIn profile link (optional)"
//             value={formData.linkedin}
//             onChange={handleChange}
//             className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//           />

//           <div className="flex gap-4">
//             <select
//               name="membershipType"
//               value={formData.membershipType}
//               onChange={handleChange}
//               className="flex-1 px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
//             >
//               <option value="">Membership type</option>
//               <option value="mentor">Mentor</option>
//               <option value="student">Student</option>
//               <option value="other">Other</option>
//             </select>
//             <select
//               name="gender"
//               value={formData.gender}
//               onChange={handleChange}
//               className="flex-1 px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
//             >
//               <option value="">Choose gender</option>
//               <option value="male">Male</option>
//               <option value="female">Female</option>
//               <option value="other">Other</option>
//             </select>
//           </div>

//           {/* Conditional fields based on membershipType */}
//           {formData.membershipType === 'mentor' && (
//             <>
//               <input
//                 type="text"
//                 name="experience"
//                 placeholder="Years of experience"
//                 value={formData.experience}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//               />
//               <input
//                 type="text"
//                 name="areaOfExpertise"
//                 placeholder="Area of expertise"
//                 value={formData.areaOfExpertise}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//               />
//             </>
//           )}

//           {formData.membershipType === 'student' && (
//             <>
//               <input
//                 type="text"
//                 name="school"
//                 placeholder="School name"
//                 value={formData.school}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//               />
//               <input
//                 type="text"
//                 name="level"
//                 placeholder="Level (e.g., High School, University)"
//                 value={formData.level}
//                 onChange={handleChange}
//                 className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//               />
//             </>
//           )}

//           {formData.membershipType === 'other' && (
//             <input
//               type="text"
//               name="occupation"
//               placeholder="Your occupation"
//               value={formData.occupation}
//               onChange={handleChange}
//               className="w-full px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
//             />
//           )}

//           <button
//             type="submit"
//             className="w-full bg-[#7C72FF] hover:bg-[#6B61E6] text-white py-2 rounded-md transition"
//             disabled={loading}
//           >
//             {loading ? 'Submitting...' : 'Submit'}
//           </button>
//         </form>
//       </div>
//     </main>
//   );
// }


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

    const submissionData = { ...formData };
    Object.keys(submissionData).forEach((key) => {
      if (
        submissionData[key as keyof MemberFormData] === '' ||
        submissionData[key as keyof MemberFormData] === undefined
      ) {
        delete submissionData[key as keyof MemberFormData];
      }
    });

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
              className="w-full px-4 py-2 rounded-md dark:bg-gray-800 dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          ))}

          <div className="flex flex-col sm:flex-row gap-4">
            <select
              name="membershipType"
              value={formData.membershipType}
              onChange={handleChange}
              className="flex-1 px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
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

          {/* Conditional fields */}
          {formData.membershipType === 'mentor' && (
            <>
              <input
                type="text"
                name="experience"
                placeholder="Years of experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                name="areaOfExpertise"
                placeholder="Area of expertise"
                value={formData.areaOfExpertise}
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
                placeholder="Level (e.g., High School, University)"
                value={formData.level}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md dark:bg-gray-800 bg-white dark:text-white text-black border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

                <input
                type="text"
                name="Major"
                placeholder="Computer Science"
                value={formData.level}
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
