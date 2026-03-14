import React from 'react';
import { useGlobalContext } from '../context/GlobalContext';
import { User, MapPin, Mail } from 'lucide-react';

const Profile = () => {
    const { user, loading } = useGlobalContext();

    if (loading) return <div className="loader">Loading profile...</div>;
    if (!user) return null;

    return (
        <div className="profile-card">
            <div style={{ display: 'inline-flex', padding: '1.5rem', backgroundColor: 'var(--border)', borderRadius: 'var(--radius-full)', marginBottom: '2rem' }}>
                 <User size={64} color="var(--primary)" />
            </div>
            <h1>{user.name}</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem', textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Mail color="var(--text-muted)" />
                    <span style={{ fontSize: '1.125rem' }}>{user.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <MapPin color="var(--text-muted)" />
                    <span style={{ fontSize: '1.125rem' }}>{user.address}</span>
                </div>
            </div>
            
            <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-around' }}>
                <div>
                   <h3 style={{ margin: 0 }}>{user.cart?.length || 0}</h3>
                   <p style={{ margin: 0 }}>Items in Cart</p>
                </div>
                <div>
                   <h3 style={{ margin: 0 }}>{user.wishlist?.length || 0}</h3>
                   <p style={{ margin: 0 }}>Wishlist Items</p>
                </div>
            </div>
        </div>
    );
};

export default Profile;
