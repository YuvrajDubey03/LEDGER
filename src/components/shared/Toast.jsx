import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';

const TYPE_COLORS = {
  success: '#34d399',
  error: '#f87171',
  info: '#f0b429',
};

export default function Toast() {
  const { toast, theme } = useApp();
  const [visible, setVisible] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (toast) { setVisible(true); }
    else { setVisible(false); }
  }, [toast]);

  return (
    <div className={`fixed bottom-6 right-6 z-[999] flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-2xl
      min-w-[200px] max-w-[320px] text-[13px] transition-all duration-300
      ${isDark ? 'bg-[#111114] border-[#2a2a35] text-[#e8e8f0]' : 'bg-white border-[#e2e2ec] text-gray-800'}
      ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}
    `}>
      <span
        className="w-2 h-2 rounded-full shrink-0"
        style={{ background: TYPE_COLORS[toast?.type] || TYPE_COLORS.info }}
      />
      {toast?.message}
    </div>
  );
}
