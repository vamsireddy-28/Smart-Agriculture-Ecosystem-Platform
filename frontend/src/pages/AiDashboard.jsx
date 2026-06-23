import { useState } from 'react';
import { predictCropPlan, predictDisease } from '../services/api';
import { BrainCircuit, Sprout, Bug, UploadCloud, ChevronRight } from 'lucide-react';

const AiDashboard = () => {
  const [activeTab, setActiveTab] = useState('planner');
  
  // Crop Planner State
  const [plannerForm, setPlannerForm] = useState({ location: '', soilType: 'Alluvial Soil', landSize: '', budget: '' });
  const [plannerResult, setPlannerResult] = useState(null);
  const [loadingPlanner, setLoadingPlanner] = useState(false);
  
  // Disease Detection State
  const [imageFile, setImageFile] = useState(null);
  const [diseaseResult, setDiseaseResult] = useState(null);
  const [loadingDisease, setLoadingDisease] = useState(false);

  const handlePlannerSubmit = async (e) => {
    e.preventDefault();
    setLoadingPlanner(true);
    try {
      const data = { ...plannerForm, landSize: Number(plannerForm.landSize), budget: Number(plannerForm.budget) };
      const res = await predictCropPlan(data);
      setPlannerResult(res);
    } catch (err) {
      alert("Error: " + err.message);
    }
    setLoadingPlanner(false);
  };

  const handleDiseaseSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) return alert("Please select an image");
    
    setLoadingDisease(true);
    try {
      const res = await predictDisease(imageFile);
      setDiseaseResult(res);
    } catch (err) {
      alert("Error: " + err.message);
    }
    setLoadingDisease(false);
  };

  return (
    <div className="container" style={{ marginTop: '2rem', maxWidth: '800px' }}>
      <div className="text-center mb-4">
        <BrainCircuit size={48} color="var(--accent-color)" style={{ margin: '0 auto 1rem' }} />
        <h1>Smart AI Center</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Powered by Advanced Machine Learning</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          className={`btn w-full ${activeTab === 'planner' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveTab('planner')}
        >
          <Sprout size={20} /> Crop Planner
        </button>
        <button 
          className={`btn w-full ${activeTab === 'disease' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setActiveTab('disease')}
        >
          <Bug size={20} /> Disease Detection
        </button>
      </div>

      {activeTab === 'planner' && (
        <div className="card">
          <h2 style={{ marginBottom: '1rem' }}>AI Crop Planner</h2>
          <form onSubmit={handlePlannerSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input className="form-control" type="text" required value={plannerForm.location} onChange={e => setPlannerForm({...plannerForm, location: e.target.value})} placeholder="e.g. Punjab" />
              </div>
              <div className="form-group">
                <label className="form-label">Soil Type</label>
                <select className="form-control" value={plannerForm.soilType} onChange={e => setPlannerForm({...plannerForm, soilType: e.target.value})}>
                  <option>Alluvial Soil</option>
                  <option>Black Soil</option>
                  <option>Red Soil</option>
                  <option>Laterite Soil</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Land Size (Acres)</label>
                <input className="form-control" type="number" required value={plannerForm.landSize} onChange={e => setPlannerForm({...plannerForm, landSize: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Budget (₹)</label>
                <input className="form-control" type="number" required value={plannerForm.budget} onChange={e => setPlannerForm({...plannerForm, budget: e.target.value})} />
              </div>
            </div>
            <button className="btn btn-accent w-full mt-4" disabled={loadingPlanner}>
              {loadingPlanner ? 'Analyzing...' : 'Get AI Recommendation'}
            </button>
          </form>

          {plannerResult && (
            <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: 'var(--surface-hover)', borderRadius: '8px', border: '1px solid var(--accent-color)' }}>
              <h3 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>AI Recommendation</h3>
              <p><strong>Suggested Crop:</strong> <span style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{plannerResult.suggestedCrop}</span></p>
              <p><strong>Expected Yield:</strong> {plannerResult.expectedYield} qtl</p>
              <p><strong>Estimated Profit:</strong> ₹{plannerResult.expectedProfit}</p>
              <p><strong>Risk Factor:</strong> {plannerResult.riskPercentage}%</p>
              <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#ffffff', borderLeft: '4px solid var(--accent-color)' }}>
                {plannerResult.message}
              </div>
              
              {plannerResult.managementPlan && (
                <div style={{ marginTop: '2rem' }}>
                  <h4 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Complete Crop Management Guide</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {plannerResult.managementPlan.map((step, idx) => (
                      <div key={idx} style={{ padding: '1.25rem', backgroundColor: '#ffffff', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                        <h5 style={{ color: 'var(--accent-color)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{step.stage}</h5>
                        <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{step.details}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === 'disease' && (
        <div className="card text-center">
          <h2 style={{ marginBottom: '1rem' }}>Crop Disease Detection</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Upload an image of a diseased leaf and let our CNN identify it.</p>
          
          <form onSubmit={handleDiseaseSubmit}>
            <div style={{ border: '2px dashed var(--border-color)', borderRadius: '8px', padding: '3rem', cursor: 'pointer', backgroundColor: 'var(--surface-hover)' }}>
              <UploadCloud size={48} color="var(--text-secondary)" style={{ margin: '0 auto 1rem' }} />
              <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} style={{ marginBottom: '1rem' }} />
              {imageFile && <p style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>{imageFile.name}</p>}
            </div>
            <button className="btn btn-accent w-full mt-4" disabled={loadingDisease || !imageFile}>
              {loadingDisease ? 'Scanning Image...' : 'Detect Disease'}
            </button>
          </form>

          {diseaseResult && (
            <div style={{
              marginTop: '2rem',
              padding: '1.5rem',
              backgroundColor: diseaseResult.predictedDisease === 'Healthy' ? '#d1fae5' : '#fee2e2',
              borderRadius: '8px',
              border: `1px solid ${diseaseResult.predictedDisease === 'Healthy' ? 'var(--accent-color)' : 'var(--error-color)'}`,
              textAlign: 'left'
            }}>
              <h3 style={{ color: diseaseResult.predictedDisease === 'Healthy' ? 'var(--accent-color)' : 'var(--error-color)', marginBottom: '1rem' }}>Detection Results</h3>
              <p><strong>Predicted Disease:</strong> {diseaseResult.predictedDisease}</p>
              <p><strong>Confidence:</strong> {diseaseResult.confidenceScore}%</p>
              <div style={{
                marginTop: '1rem',
                padding: '1rem',
                backgroundColor: '#ffffff',
                borderLeft: `4px solid ${diseaseResult.predictedDisease === 'Healthy' ? 'var(--accent-color)' : 'var(--error-color)'}`
              }}>
                <p style={{ marginBottom: '0.5rem' }}><strong>Treatment:</strong> {diseaseResult.treatmentRecommendation}</p>
                <p style={{ marginBottom: '0.5rem' }}><strong>Recommended Fertilizers/Products:</strong> {diseaseResult.fertilizers}</p>
                <p><strong>Precautions to Take:</strong> {diseaseResult.precautions}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AiDashboard;
