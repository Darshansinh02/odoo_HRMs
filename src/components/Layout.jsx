
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

import TopBar from './TopBar';

const Layout = () => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>
            <Sidebar />
            <main style={{ marginLeft: '260px', flex: 1, padding: '2rem', overflowY: 'auto' }}>
                <TopBar />
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
