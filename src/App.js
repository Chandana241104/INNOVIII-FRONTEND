import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import MemberStart from './components/MemberStart';
import MentorStart from './components/MentorStart';
import TestRunner from './components/TestRunner';
import AdminLogin from './components/Admin/Login';
import AdminDashboard from './components/Admin/Dashboard';
import SubmissionDetail from './components/Admin/SubmissionDetail';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/member/start" element={<MemberStart/>}/>
        <Route path="/mentor/start" element={<MentorStart/>}/>
        <Route path="/test/:id" element={<TestRunner/>}/>
        <Route path="/admin/login" element={<AdminLogin/>}/>
        <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
        <Route path="/admin/submissions/:id" element={<SubmissionDetail/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;