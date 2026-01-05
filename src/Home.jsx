

import { useState, useEffect } from "react";
import ImageSlider from "./components/ImageSlider";

import {
  vc,info,DNSlogo,FACElogo,Twitierlogo,LINKElogo,
  INSTAlogo,DRAPJ,NAAC} from "./components/Images";


import "./App.css";

function Home() {


  return (
    <div>

      {/* =================== TOP LINKS (same) =================== */}
      <table className="tablefirst">
        <a className="a">Home</a>
        <a className="a">Download</a>
        <a className="a">Tenders</a>
        <a className="a">Circulars</a>
        <a className="a">Media Coverage</a>
        <a className="a">Press Release</a>
        <a className="a">Photo Gallery</a>
        <a className="a">Fee Structure</a>
        <a className="a">FAQ</a>
        <a className="a">Contact Us</a>
        <a className="a">Innovation & Incubation</a>
        <a className="a">Placement</a>
      </table>

      {/* =================== HEADER (same) =================== */}
      <nav className="flex items-center p-4">
        <img src={DNSlogo} className="w-20 hover:w-22" />

        <div>
          <h1 className="text-xl ml-8 font-medium ">
            डॉ. एपीजे अब्दुल कलाम प्राविधिक विश्वविद्यालय, उत्तर प्रदेश, लखनऊ
          </h1>
          <h2 className="text-base ml-8 font-medium">
            Dr APJ Abdul Kalam Technical University, Uttar Pradesh, Lucknow
          </h2>
          <h6 className="ml-6 text-sm text-gray-600">
            (Formerly Uttar Pradesh Technical University)
          </h6>
        </div>

        <div className="ml-8">
          <div className="flex gap-2">
            <img src={FACElogo} className="w-10 rounded-full hover:w-11" />
            <img src={Twitierlogo} className="w-10 rounded-full hover:w-11" />
            <img src={LINKElogo} className="w-10 rounded-full hover:w-12" />
            <img src={INSTAlogo} className="w-10 rounded-full hover:w-14" />
          </div>

          <input
            type="text"

            placeholder="Search"
            className="w-64 h-10 mt-3 rounded-full border px-4"
          />
        </div>

        <img src={DRAPJ} className="ml-6 w-23 h-23 rounded-full hover:w-25 h-25" />
        <img src={NAAC} className="ml-6 w-27 h-23 rounded-full hover:w-25 h-25" />
      </nav>

      {/* =================== MENU BAR (same) =================== */}
      <div>
        <table className="h-11 bg-red-950 text-white border-y-2 w-full text-center ">
          <a className="a">About Us</a>
          <a className="a">Governance</a>
          <a className="a">Faculty/Institution</a>
          <a className="a">Academics</a>
          <a className="a">Admissions</a>
          <a className="a">Examinations</a>
          <a className="a">Result</a>
          <a className="a">Reports</a>
          <a className="a">RTI</a>
          <a className="a">Collaborations</a>
          <a className="a">Affiliation</a>
          <a className="a">Policies</a>
          <a className="a">IQAC</a>
          <a className="a">Lokpal</a>
        </table>
      </div>

      {/* ====================================================== */}
      {/* =================== SLIDER + SIDEBAR ================= */}
      {/* ====================================================== */}

      <div className="relative flex gap-4 p-4">

        {/* ===== LEFT SIDEBAR (AKTU OFFICIAL STYLE) ===== */}
        <div className="fixed  flex flex-col  ">

          <button className=" bg-red-950 text-white rounded-full w-30 h-12 rotate-90 origin-left font-semibold ml-3">
            AKTU-ERP
          </button>

          <button className="bg-red-950 text-white rounded-full w-30 h-12 rotate-90 origin-left font-semibold  ml-3 mt-19 ">
            Minutes
          </button>

          {/* HELP DESK BOX (exact red one from photo) */}
          <div className="bg-red-950 text-white rounded-full w-74 h-14 flex items-center px-4   mt-30 ml-20">
            <i className="fa-solid fa-headset text-4xl"></i>
            <div>
              <h4 className="font-semibold text-sm ml-3">Student's Grievance Help Desk</h4>
              <h1 className="text-base font-bold ml-3">Call Us: 0522 2338605</h1>
            </div>
          </div>
        </div>

        {/* ===== BIG IMAGE SLIDER ===== */}
        <div className="w-full h-[350px]">
  <ImageSlider />
</div>

{/* =================== IMPORTANT LINKS + WHAT'S NEW =================== */}
<div className="flex gap-4 px-4 pb-6">

  {/* IMPORTANT LINKS */}
  <div className="w-1/2 bg-blue-100 rounded-md shadow border border-blue-300">
    <div className="bg-blue-500 text-white px-4 py-2 font-semibold flex justify-between">
      <span>IMPORTANT LINKS</span>
      <span>▼</span>
    </div>

    <ul className="p-4 text-sm space-y-3 text-blue-900">
      <li className="border-b pb-1 flex justify-between">
        <span>जेम निविदा आमंत्रण सूचना</span>
        <span className="text-red-600 font-bold">New</span>
      </li>

      <li className="border-b pb-1 flex justify-between">
        <span>Students Grievance Redressal Committee (SGRC)</span>
        <span className="text-red-600 font-bold">New</span>
      </li>

      <li className="border-b pb-1">ODOP Nodal Details</li>
      <li className="border-b pb-1">Account Balance Sheet</li>

      <li className="border-b pb-1 flex justify-between">
        <span>Pre PG Registration 2025-26</span>
        <span className="text-red-600 font-bold">New</span>
      </li>
    </ul>
  </div>

  {/* WHAT'S NEW */}
  <div className="w-1/2 bg-green-100 rounded-md shadow border border-green-300">
    <div className="bg-green-500 text-white px-4 py-2 font-semibold flex justify-between">
      <span>WHAT'S NEW</span>
      <span>▼</span>
    </div>

    <ul className="p-4 text-sm space-y-3 text-green-900">
      <li className="border-b pb-1">
        Answer Key – Ph.D. Entrance Examination (27.09.2025)
      </li>

      <li className="border-b pb-1">
        Regarding admission in M.Tech for session 2025–26 at IET Lucknow
      </li>

      <li className="border-b pb-1">
        U.P Institute of Design, AKTU Noida – Screening Result
      </li>

      <li className="border-b pb-1">
        Recruitment for Teaching posts (Regular) – Center for Advanced Studies
      </li>
    </ul>
  </div>

</div>

</div>
<div className="flex  border-dashed">
<button className="bg-red-950 text-white w-23 h-12 ">Notice</button>
 <div className="w-full h-12 bg-blue-200 border-y-2 relative overflow-x-hidden border-dashed">

  <div className="absolute inset-0 flex items-center animate-slideMenu overflow-hidden ">

    <table className="text-blue-600  text-center overflow-hidden flex   ">  
      
        <a  href="#" class="w-34">About Us ||</a>
          <a href="#"  class="w-43">Governance ||</a>
          <a  href="#" class="w-56">Faculty/Institution||</a>
          <a  href="#" class="w-38">Academics ||</a>
          <a  href="#" class="w-40">Admissions ||</a>
          <a  href="#" class="w-45">Examinations||</a>
          <a  href="#" class="w-28">Result ||</a>
          <a  href="#" class="w-30">Reports ||</a>
          <a href="#"  class="w-28">RTI ||</a>
          <a href="#"  class="w-40">Collaborations||</a>
          <a  href="#" class="w-37">Affiliation ||</a>
          <a  href="#" class="w-30">Policies ||</a>
          <a  href="#" class="w-20">IQAC</a>
         
       
        </table>
        </div>

</div>
</div>
 <div class="w-full h-14 bg-blue-200 text-center justify-center"> <h1 class="p-3 text-2xl">Admission 2025-26</h1></div>
  <div  class="w-full h-14 bg-blue-200 text-center justify-center mt-1"> <a href="https://uptac.admissions.nic.in/" class="p-3 text-2xl">https://uptac.admissions.nic.in/</a></div>
 
<div>
<img src={info} />
</div>
{/* =================== VC MESSAGE SECTION =================== */}
<div className="px-6 py-8 flex gap-6">

 
  <div className="w-1/4">
    <img
      src={vc}
      className="rounded-xl w-full shadow-md"
    />
  </div>

  {/* VC Message */}
  <div className="w-3/4 bg-gray-300 p-6 rounded-xl shadow">
    <h2 className="text-2xl font-bold text-red-800 mb-3">VICE CHANCELLOR'S MESSAGE</h2>
    <p className="text-gray-700 leading-relaxed text-sm">
      Dr. A.P.J Abdul Kalam Technical University, Uttar Pradesh, has been continuously
      working to improve the standard of technical education. The vision of the
      University is to produce high-quality engineers and professionals for the nation.
    </p>
    <button className="mt-4 bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-900">
      Read More →
    </button>
  </div>

</div>
{/* =================== NOTIFICATIONS =================== */}
<div className="px-6 py-8 bg-blue-200">

  <h2 className="text-xl font-bold text-red-700 mb-4 bg-transparent">LATEST NOTIFICATIONS</h2>

  <ul className="bg-green-100 shadow rounded-xl p-4 space-y-3 border">

    <li className="border-b pb-2 text-red-950 font-bold ">
      ➤ Circular regarding practical exams – 2025
    </li>

    <li className="border-b pb-2 text-red-950 font-bold ">
      ➤ Notice: M.Tech Registration for 2025-26 session
    </li>

    <li className="border-b pb-2 text-red-950 font-bold">
      ➤ Revised Academic Calendar 2025 (All Courses)
    </li>

    <li className=" pb-2 text-red-950 font-bold">
      ➤ Student Grievance Redressal Portal – Active
    </li>

  </ul>

</div>
{/* =================== QUICK LINKS =================== */}
<div className="px-6 py-8 bg-green-100">

  <h2 className="text-xl font-bold text-blue-700 mb-4 ">QUICK LINKS</h2>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

    <button className="bg-blue-600 text-white py-3 rounded-lg shadow hover:bg-blue-800">
      Student Login
    </button>

    <button className="bg-blue-600 text-white py-3 rounded-lg shadow hover:bg-blue-800">
      ERP Portal
    </button>

    <button className="bg-blue-600 text-white py-3 rounded-lg shadow hover:bg-blue-800">
      College List
    </button>

    <button className="bg-blue-600 text-white py-3 rounded-lg shadow hover:bg-blue-800">
      Academic Calendar
    </button>

  </div>

</div>
{/* =================== FOOTER =================== */}
<footer className="bg-red-900 text-white px-6 py-10 ">

  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

    <div>
      <h3 className="font-bold text-lg">ABOUT AKTU</h3>
      <p className="text-sm mt-3">
        Dr. A.P.J Abdul Kalam Technical University, Uttar Pradesh, Lucknow —
        dedicated to providing excellence in technical education.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-lg">USEFUL LINKS</h3>
      <ul className="mt-3 space-y-2 text-sm">
        <li>Examinations</li>
        <li>Results</li>
        <li>Affiliation</li>
        <li>Student Services</li>
      </ul>
    </div>

    <div>
      <h3 className="font-bold text-lg">CONTACT</h3>
      <p className="text-sm mt-3">Sector-11, Jankipuram, Lucknow, UP</p>
      <p className="text-sm mt-1">Phone: 0522 – 2336805</p>
      <p className="text-sm mt-1">Email: registrar@aktu.ac.in</p>
    </div>

  </div>

  <p className="text-center mt-8 text-sm">© 2025 AKTU — All Rights Reserved</p>

</footer>

    </div>
  );
}

export default Home;

