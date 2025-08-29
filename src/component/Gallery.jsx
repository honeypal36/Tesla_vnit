import React, { useState } from 'react';
import '../App.css';

function Gallery() {
    const [selectedEvent, setSelectedEvent] = useState(null);

    const events = [
        {
            id: 1,
            title: "Annual Tech Fest",
            description: "Showcasing innovative electric vehicle technologies",
            image: "/path-to-event1-image.jpg" // Replace with actual image path
        },
        {
            id: 2,
            title: "EV Workshop",
            description: "Hands-on experience with electric vehicle components",
            image: "/path-to-event2-image.jpg"
        },
        {
            id: 3,
            title: "Racing Competition",
            description: "High-performance electric vehicle racing event",
            image: "/path-to-event3-image.jpg"
        },
        {
            id: 4,
            title: "Design Exhibition",
            description: "Showcasing innovative EV designs and prototypes",
            image: "/path-to-event4-image.jpg"
        },
        {
            id: 5,
            title: "Team Building",
            description: "Collaborative events and team activities",
            image: "/path-to-event5-image.jpg"
        },
        {
            id: 6,
            title: "Research Symposium",
            description: "Presenting latest research in EV technology",
            image: "/path-to-event6-image.jpg"
        },
        {
            id: 7,
            title: "Industry Meet",
            description: "Networking with industry professionals",
            image: "/path-to-event7-image.jpg"
        },
        {
            id: 8,
            title: "Innovation Summit",
            description: "Future of electric vehicle technology",
            image: "/path-to-event8-image.jpg"
        }
    ];

    const EventCard = ({ event }) => (
        <div 
            className="event-card"
            onClick={() => setSelectedEvent(event)}
            style={{
                background: '#1a1a1a',
                borderRadius: '10px',
                padding: '20px',
                cursor: 'pointer',
                transition: 'transform 0.3s ease',
                height: '250px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
            }}
        >
            <div 
                className="event-image"
                style={{
                    height: '150px',
                    background: '#2a2a2a',
                    borderRadius: '8px',
                    marginBottom: '15px'
                }}
            >
                {/* Replace with actual image */}
                <div style={{ width: '100%', height: '100%', background: '#2a2a2a' }}></div>
            </div>
            <div>
                <h3 style={{ color: '#4BA6F0', marginBottom: '5px' }}>{event.title}</h3>
                <p style={{ color: '#888', fontSize: '0.9rem' }}>{event.description}</p>
            </div>
        </div>
    );

    const ImageGalleryModal = ({ event, onClose }) => (
        <div 
            className="modal-overlay"
            onClick={onClose}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0,0,0,0.8)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000
            }}
        >
            <div 
                className="modal-content"
                onClick={e => e.stopPropagation()}
                style={{
                    background: '#1a1a1a',
                    padding: '20px',
                    borderRadius: '10px',
                    width: '90%',
                    maxWidth: '1200px',
                    maxHeight: '90vh',
                    overflow: 'auto',
                    margin: '20px'
                }}
            >
                <h2 style={{ color: '#4BA6F0', marginBottom: '20px' }}>{event.title}</h2>
                <div style={{ 
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '15px',
                    marginBottom: '20px'
                }}>
                    {[1, 2, 3, 4, 5].map((imgNum) => (
                        <div
                            key={imgNum}
                            style={{
                                background: '#2a2a2a',
                                aspectRatio: '16/9',
                                borderRadius: '8px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                color: '#555'
                            }}
                        >
                            Image {imgNum}
                        </div>
                    ))}
                </div>
                <button 
                    onClick={onClose}
                    style={{
                        background: '#4BA6F0',
                        color: '#fff',
                        border: 'none',
                        padding: '10px 20px',
                        borderRadius: '5px',
                        marginTop: '20px',
                        cursor: 'pointer'
                    }}
                >
                    Close
                </button>
            </div>
        </div>
    );

    return (
        <div style={{ padding: '50px 20px' }}>
            <h1 style={{ 
                textAlign: 'center', 
                color: 'white', 
                marginBottom: '40px',
                fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
                paddingTop: '60px'
            }}>
                Event Gallery
            </h1>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '20px',
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 15px'
            }}>
                {events.map(event => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>

            {selectedEvent && (
                <ImageGalleryModal 
                    event={selectedEvent} 
                    onClose={() => setSelectedEvent(null)} 
                />
            )}
        </div>
    );
}

export default Gallery;