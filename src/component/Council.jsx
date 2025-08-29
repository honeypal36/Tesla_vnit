import React from 'react';
import '../App.css';

function Council() {
    const councilMembers = [
        {
            id: 1,
            name: "Aravind Kumar",
            position: "President",
            image: "/path-to-image.jpg" // Will be added later
        },
        {
            id: 2,
            name: "Vaibhav Sharma",
            position: "Vice President",
            image: "/path-to-image.jpg"
        },
        {
            id: 3,
            name: "Ashwin Gupta",
            position: "Technical Head",
            image: "/path-to-image.jpg"
        },
        {
            id: 4,
            name: "Rushikesh Patil",
            position: "Design Head",
            image: "/path-to-image.jpg"
        },
        {
            id: 5,
            name: "Kajal Pawar",
            position: "Management Head",
            image: "/path-to-image.jpg"
        },
        {
            id: 6,
            name: "Gourav Singh",
            position: "Research Head",
            image: "/path-to-image.jpg"
        }
    ];

    const MemberCard = ({ member }) => (
        <div 
            className="member-card"
            style={{
                background: '#1a1a1a',
                borderRadius: '12px',
                overflow: 'hidden',
                transition: 'transform 0.3s ease',
                height: '320px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                '&:hover': {
                    transform: 'translateY(-5px)'
                }
            }}
        >
            <div 
                className="member-image"
                style={{
                    height: '250px',
                    background: 'linear-gradient(145deg, #1a1a1a 0%, #000 100%)',
                    position: 'relative'
                }}
            >
                {/* Placeholder for member image */}
                <div style={{ 
                    width: '100%', 
                    height: '100%', 
                    background: 'linear-gradient(145deg, #2a2a2a 0%, #1a1a1a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#444',
                    fontSize: '0.9rem'
                }}>
                    Member Photo
                </div>
            </div>
            <div style={{ 
                padding: '15px', 
                textAlign: 'center',
                background: 'linear-gradient(180deg, #1a1a1a 0%, #151515 100%)'
            }}>
                <h3 style={{ 
                    color: '#4BA6F0', 
                    marginBottom: '4px',
                    fontSize: '1.1rem',
                    fontWeight: '600'
                }}>
                    {member.name}
                </h3>
                <p style={{ 
                    color: '#888', 
                    fontSize: '0.9rem',
                    margin: '0'
                }}>
                    {member.position}
                </p>
            </div>
        </div>
    );

    return (
        <div style={{ 
            padding: '50px 20px',
            minHeight: '100vh',
            background: '#000'
        }}>
            <h1 style={{ 
                textAlign: 'center', 
                color:'white', 
                marginBottom: '50px',
                fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
                paddingTop: '60px'
            }}>
                Council Members
            </h1>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '30px',
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 15px'
            }}>
                {councilMembers.map(member => (
                    <MemberCard key={member.id} member={member} />
                ))}
            </div>
        </div>
    );
}

export default Council;