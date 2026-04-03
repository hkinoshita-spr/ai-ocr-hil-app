import React from 'react';
import { Icons } from '../utils/icons';

export default function DocumentViewer({ t }) {
  return (
    <div className="vw">
      <div className="vw-b">
        <div className="pp">
          <h2>Employee Verification for Disability Claim Form</h2>
          <p className="it">
            INSTRUCTIONS: This form is to be completed by the Employer/HR Department or the Employee...
          </p>
          <h3>SECTION 1: EMPLOYEE INFORMATION</h3>
          <table>
            <thead><tr><th style={{ width: '40%' }}>Field</th><th>Details</th></tr></thead>
            <tbody>
              <tr><td><b>Employee Name</b></td><td>Joe Smith</td></tr>
              <tr><td><b>Employee ID</b></td><td>123699</td></tr>
              <tr><td><b>Job Title</b></td><td>Plumber</td></tr>
              <tr><td><b>Social Security Number (Last 4)</b></td><td>7888</td></tr>
              <tr><td><b>Date of Hire</b></td><td>Dec 14 1998</td></tr>
            </tbody>
          </table>
          <h3>SECTION 2: INCIDENT &amp; MEDICAL DESCRIPTION</h3>
          <table>
            <thead><tr><th style={{ width: '40%' }}>Question</th><th>Answer/Details</th></tr></thead>
            <tbody>
              <tr><td>1. Date symptoms first appeared or accident occurred</td><td><i>May 26 2014</i></td></tr>
              <tr><td>2. Is the condition work-related?</td><td>☑ Yes &nbsp; ☐ No</td></tr>
              <tr><td>3. Description of Incident/Sickness</td><td><i>I started having abdominal pain</i></td></tr>
              <tr><td>4. Medical Diagnosis reported</td><td><i>abdominal strain</i></td></tr>
            </tbody>
          </table>
        </div>
      </div>
      {/* Viewer Toolbar */}
      <div className="vt">
        <button className="vt-b">{Icons.sidebar(15)}</button>
        <div className="vt-d" />
        <button className="vt-b">{Icons.maximize(15)}</button>
        <button className="vt-b">{Icons.rotateCcw(15)}</button>
        <div className="vt-d" />
        <button className="vt-b">{Icons.minus(15)}</button>
        <button className="vt-b">{Icons.plus(15)}</button>
        <div className="vt-d" />
        <button className="vt-b">{Icons.rotateCw(15)}</button>
        <button className="vt-b">{Icons.gear(15)}</button>
        <div className="vt-d" />
        <button className="vt-b">{Icons.tag(14)}</button>
        <button className="vt-b">{Icons.edit3(15)}</button>
      </div>
    </div>
  );
}
