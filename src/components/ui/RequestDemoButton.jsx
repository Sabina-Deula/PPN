import React from 'react';
import { useNavigate } from 'react-router-dom';
import {Button} from './button';
import { Icon } from '../../utils/iconMapper';

const RequestDemoButton = ({ className = '', ...props }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/request-demo');
  };

  return (
    <Button 
      size="lg" 
      variant="outline" 
      className={`border-white/50 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl backdrop-blur-sm ${className}`}
      onClick={handleClick}
      {...props}
    >
      <Icon name="play" className="mr-2 h-5 w-5" />
      Request Demo
    </Button>
  );
};

export default RequestDemoButton;