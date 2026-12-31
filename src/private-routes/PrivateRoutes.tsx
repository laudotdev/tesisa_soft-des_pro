import { useAuth } from '../context/AuthContext.tsx';
import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react';

// pang tangal ng warning sa children: any
type LayoutProps = {
    children: ReactNode;
}

const PrivateRoutes = ({ children }: LayoutProps) => {
    
    const { session } = useAuth();

    // checker debug
    if(session === null) { 
        console.log("Di ka nakalogin");
    }    

    return <>{session ? <>{children}</> : <Navigate to="/login" />}</>
}

export default PrivateRoutes;