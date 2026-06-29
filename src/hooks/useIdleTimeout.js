import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/slices/authSlice';

const IDLE_TIME = 1.5 * 60 * 1000; // 2:30 minutos de espera

const useIdleTimeout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const timeoutRef = useRef(null);

  const logoutUser = () => {
    alert('Su sesión expiró por inactividad.');

    dispatch(logout());

    navigate('/login', { replace: true });
  };

  const resetTimer = () => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(logoutUser, IDLE_TIME);
  };

  useEffect(() => {
    const events = [
      'mousemove',
      'mousedown',
      'keypress',
      'scroll',
      'touchstart',
    ];

    events.forEach((event) =>
      window.addEventListener(event, resetTimer)
    );

    resetTimer();

    return () => {
      clearTimeout(timeoutRef.current);

      events.forEach((event) =>
        window.removeEventListener(event, resetTimer)
      );
    };
  }, []);
};

export default useIdleTimeout;