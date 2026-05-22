import React from 'react';

// Hero Section Skeleton Mock
export const HeroSkeleton = () => (
  <div className="container py-5 mt-5">
    <div className="row align-items-center gy-5">
      <div className="col-lg-7 text-start">
        <div className="skeleton-box mb-3" style={{ width: '140px', height: '30px', borderRadius: '30px' }} />
        <div className="skeleton-box mb-3" style={{ width: '85%', height: '55px' }} />
        <div className="skeleton-box mb-4" style={{ width: '60%', height: '35px' }} />
        <div className="skeleton-box mb-5" style={{ width: '90%', height: '80px' }} />
        <div className="d-flex gap-3">
          <div className="skeleton-box" style={{ width: '160px', height: '45px', borderRadius: '50px' }} />
          <div className="skeleton-box" style={{ width: '140px', height: '45px', borderRadius: '50px' }} />
        </div>
      </div>
      <div className="col-lg-5 d-flex justify-content-center">
        <div className="skeleton-box" style={{ width: '320px', height: '420px', borderRadius: '24px' }} />
      </div>
    </div>
  </div>
);

// About & Credentials Split Timeline Skeleton Mock
export const InfoSkeleton = () => (
  <div className="container py-5">
    <div className="row g-5">
      <div className="col-md-6">
        <div className="skeleton-box mb-4" style={{ width: '40%', height: '40px' }} />
        <div className="skeleton-box mb-3" style={{ width: '100%', height: '100px' }} />
        <div className="skeleton-box mb-4" style={{ width: '90%', height: '60px' }} />
        <div className="row g-3">
          <div className="col-6"><div className="skeleton-box" style={{ height: '80px', borderRadius: '16px' }} /></div>
          <div className="col-6"><div className="skeleton-box" style={{ height: '80px', borderRadius: '16px' }} /></div>
        </div>
      </div>
      <div className="col-md-6">
        <div className="skeleton-box mb-4" style={{ width: '50%', height: '40px' }} />
        <div className="d-flex flex-column gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton-box" style={{ height: '90px', borderRadius: '14px' }} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Project Showcase Cards Grid Skeleton Mock
export const ProjectsSkeleton = () => (
  <div className="container py-5">
    <div className="text-center mb-5 d-flex flex-column align-items-center">
      <div className="skeleton-box mb-3" style={{ width: '250px', height: '45px' }} />
      <div className="skeleton-box" style={{ width: '400px', height: '20px' }} />
    </div>
    <div className="row g-4">
      {[1, 2, 3].map((i) => (
        <div className="col-lg-4 col-md-6" key={i}>
          <div className="glass-card p-0 overflow-hidden" style={{ background: 'rgba(255,255,255,0.01)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.03)' }}>
            <div className="skeleton-box" style={{ width: '100%', height: '200px', borderRadius: '0' }} />
            <div className="p-4">
              <div className="skeleton-box mb-2" style={{ width: '60px', height: '20px' }} />
              <div className="skeleton-box mb-3" style={{ width: '80%', height: '28px' }} />
              <div className="skeleton-box mb-4" style={{ width: '100%', height: '50px' }} />
              <div className="d-flex justify-content-between">
                <div className="skeleton-box" style={{ width: '90px', height: '20px' }} />
                <div className="skeleton-box" style={{ width: '90px', height: '20px' }} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);