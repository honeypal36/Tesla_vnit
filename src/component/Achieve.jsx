import React, { useState } from 'react';
import '../App.css';

function Achieve() {
    const [activeTab, setActiveTab] = useState('projects');

    const projects = [
        {
            title: "Electric Vehicle Development",
            description: "Successfully completed and made fully functional an electric vehicle started by senior batch. Planning next-generation lightweight, high-speed EV with advanced Battery Management System and foldable solar panels.",
            funds: "₹1,00,000",
            image: "/path-to-ev-image.jpg" // Placeholder
        },
        {
            title: "Low Cost Trolley Vehicle",
            description: "Successfully developed and completed a 3-wheeler goods carrier with max speed of 43 km/h, load capacity of 200kg, and range of 70km per charge.",
            funds: "₹75,000",
            specs: ["Max speed: 43 km/h", "Load: 200kg", "Range: 70km/charge"],
            image: "/path-to-trolley-image.jpg" // Placeholder
        },
        {
            title: "Solar Charger Development",
            description: "Developing solar charger with MPPT charge controller using existing solar panels. Planning to establish solar charging station at club premises.",
            funds: "₹20,000",
            image: "/path-to-solar-image.jpg" // Placeholder
        },
        {
            title: "Battery Management System",
            description: "Designing comprehensive BMS for 72V, 42Ah battery pack configuration. Studying various sensors and auxiliaries for efficient battery management.",
            funds: "₹45,000",
            image: "/path-to-bms-image.jpg" // Placeholder
        },
        {
            title: "Energy Harvesting Innovation",
            description: "Exploring piezoelectric and linear generator mechanisms. Targeting energy extraction from railway platform vibrations and tree movements.",
            funds: "₹15,000",
            image: "/path-to-energy-image.jpg" // Placeholder
        },
        {
            title: "Delivery Drone Project",
            description: "Designing autonomous package transport drone with GPS navigation. Incorporating obstacle avoidance and real-time communication systems.",
            funds: "₹20,000",
            image: "/path-to-drone-image.jpg" // Placeholder
        }
    ];

    const workshops = [
        {
            title: "SolidWorks Workshop",
            date: "October 19, 2024",
            duration: "2 hours",
            target: "Second-year students",
            focus: "CAD software introduction and EV component design",
            image: "/path-to-solidworks-image.jpg" // Placeholder
        },
        {
            title: "Fusion 360 Workshop",
            date: "January 11, 2025",
            duration: "3 hours",
            target: "First-year students",
            focus: "Comprehensive CAD training with hands-on projects",
            image: "/path-to-fusion360-image.jpg" // Placeholder
        },
        {
            title: "MATLAB Workshop",
            date: "January 18, 2025",
            target: "First-year students",
            focus: "Technical skills development, circuit design, simulation, and analysis",
            image: "/path-to-matlab-image.jpg" // Placeholder
        },
        {
            title: "PCB Design Workshop",
            date: "March 2025",
            focus: "Circuit design, component selection, schematic creation, and layout techniques",
            image: "/path-to-pcb-image.jpg" // Placeholder
        }
    ];

    const strengths = [
        "Technical Excellence: Strong execution across multiple engineering domains",
        "Educational Impact: Comprehensive workshop program for skill development",
        "Innovation Focus: Cutting-edge projects in sustainable transportation and energy",
        "Community Engagement: Active outreach to inspire next generation of engineers",
        "Cost-Effective Solutions: Developing affordable alternatives to commercial products",
        "Sustainability Focus: Emphasis on renewable energy and eco-friendly transportation"
    ];

    const ProjectCard = ({ project }) => (
        <div style={{
            background: '#1a1a1a',
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '20px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
            <div style={{
                height: '200px',
                background: '#2a2a2a',
                position: 'relative'
            }}>
                <div style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(145deg, #2a2a2a 0%, #1a1a1a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#444'
                }}>
                    Project Image
                </div>
            </div>
            <div style={{ padding: '20px' }}>
                <h3 style={{ color: '#4BA6F0', marginBottom: '10px' }}>{project.title}</h3>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '10px' }}>{project.description}</p>
                {project.specs && (
                    <ul style={{ color: '#888', fontSize: '0.9rem', marginBottom: '10px', paddingLeft: '20px' }}>
                        {project.specs.map((spec, index) => (
                            <li key={index}>{spec}</li>
                        ))}
                    </ul>
                )}
                <div style={{ color: '#4BA6F0', fontSize: '0.9rem', fontWeight: 'bold' }}>
                    Required Funds: {project.funds}
                </div>
            </div>
        </div>
    );

    const WorkshopCard = ({ workshop }) => (
        <div style={{
            background: '#1a1a1a',
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '20px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
            <div style={{
                height: '150px',
                background: '#2a2a2a',
                position: 'relative'
            }}>
                <div style={{
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(145deg, #2a2a2a 0%, #1a1a1a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#444'
                }}>
                    Workshop Image
                </div>
            </div>
            <div style={{ padding: '20px' }}>
                <h3 style={{ color: '#4BA6F0', marginBottom: '10px' }}>{workshop.title}</h3>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '5px' }}>Date: {workshop.date}</p>
                {workshop.duration && (
                    <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '5px' }}>Duration: {workshop.duration}</p>
                )}
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '5px' }}>Target: {workshop.target}</p>
                <p style={{ color: '#888', fontSize: '0.9rem' }}>Focus: {workshop.focus}</p>
            </div>
        </div>
    );

    return (
        <div style={{
            padding: '50px 20px',
            minHeight: '100vh',
            background: '#000',
            color: '#fff'
        }}>
            <h1 style={{
                textAlign: 'center',
                color: 'white',
                marginBottom: '40px',
                fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
                paddingTop: '60px'
            }}>
                Our Achievements
            </h1>

            {/* Navigation Tabs */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '20px',
                marginBottom: '40px',
                flexWrap: 'wrap'
            }}>
                {['projects', 'workshops', 'strengths'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                            background: activeTab === tab ? '#4BA6F0' : '#1a1a1a',
                            color: '#fff',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            textTransform: 'capitalize'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content Sections */}
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 15px'
            }}>
                {activeTab === 'projects' && (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '20px'
                    }}>
                        {projects.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                        ))}
                    </div>
                )}

                {activeTab === 'workshops' && (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '20px'
                    }}>
                        {workshops.map((workshop, index) => (
                            <WorkshopCard key={index} workshop={workshop} />
                        ))}
                    </div>
                )}

                {activeTab === 'strengths' && (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '20px',
                        padding: '20px'
                    }}>
                        {strengths.map((strength, index) => (
                            <div
                                key={index}
                                style={{
                                    background: '#1a1a1a',
                                    padding: '20px',
                                    borderRadius: '12px',
                                    color: '#888',
                                    fontSize: '0.9rem',
                                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                                }}
                            >
                                <strong style={{ color: '#4BA6F0' }}>
                                    {strength.split(':')[0]}:
                                </strong>
                                {strength.split(':')[1]}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Achieve;