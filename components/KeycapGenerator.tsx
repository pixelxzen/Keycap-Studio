'use client';

import React, { useState, useRef } from 'react';
import { toPng, toSvg } from 'html-to-image';

const palettes = {
  '基础原色': ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFFFFF', '#FF8000'],
  '包豪斯': ['#FF0000', '#0000FF', '#FFFF00', '#000000', '#FFFFFF'],
  '大地色系': ['#8B4513', '#A0522D', '#D2691E', '#CD853F', '#DEB887'],
  '云舞': ['#F0EEE9', '#E6E4DF', '#DCDAD5', '#D2D0CB', '#C8C6C1'],
  '幻变青': ['#004D40', '#00695C', '#00796B', '#00897B', '#009688', '#26A69A'],
  '高级中性': ['#FAF9F6', '#EFEBE9', '#D7CCC8', '#BCAAA4', '#A1887F', '#8D6E63'],
  '柔和渐变': ['#A1C4FD', '#C2E9FB', '#E0C3FC', '#8EC5FC', '#FFDEE9', '#B5FFFC'],
  '生态灵感': ['#2D4A22', '#4A6741', '#7A9A7E', '#B5C9B3', '#E2E8E0'],
  '敦煌': ['#B35C44', '#D9A05B', '#6B8E73', '#4E7C88', '#CBB387', '#8B6B62'],
  '故宫': ['#A61B29', '#ECA400', '#004B5B', '#007A74', '#D4C4B7', '#222222'],
};

const shapes = {
  '方形': 'rounded-none',
  '圆形': 'rounded-full',
  '六边形': '[clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]',
};

const cameraAngles = {
  '右上': 'rotateX(60deg) rotateZ(-45deg)',
  '左上': 'rotateX(60deg) rotateZ(45deg)',
  '右下': 'rotateX(60deg) rotateZ(-135deg)',
  '左下': 'rotateX(60deg) rotateZ(135deg)',
  '俯视': 'rotateX(0deg) rotateZ(0deg)',
};

const getContrastColor = (hex: string) => {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substr(0, 2), 16);
  const g = parseInt(cleanHex.substr(2, 2), 16);
  const b = parseInt(cleanHex.substr(4, 2), 16);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return (yiq >= 128) ? '#000000' : '#FFFFFF';
};

export default function KeycapGenerator() {
  const [characters, setCharacters] = useState('DE\nSIGN\nFOUN\nDERS');
  const [palette, setPalette] = useState<keyof typeof palettes>('包豪斯');
  const [shape, setShape] = useState<keyof typeof shapes>('方形');
  const [thickness, setThickness] = useState(16);
  const [angle, setAngle] = useState<keyof typeof cameraAngles>('右上');
  const [textColor, setTextColor] = useState<'自动' | '黑色' | '白色'>('自动');
  const [border, setBorder] = useState(1);
  const canvasRef = useRef<HTMLDivElement>(null);

  const exportPng = async () => {
    if (canvasRef.current) {
      try {
        const dataUrl = await toPng(canvasRef.current, { cacheBust: true, skipFonts: true });
        const link = document.createElement('a');
        link.download = 'keycaps-design.png';
        link.href = dataUrl;
        link.click();
      } catch (error) {
        console.error('导出 PNG 失败:', error);
      }
    }
  };

  const exportSvg = async () => {
    if (canvasRef.current) {
      try {
        const dataUrl = await toSvg(canvasRef.current, { cacheBust: true, skipFonts: true });
        const link = document.createElement('a');
        link.download = 'keycaps-design.svg';
        link.href = dataUrl;
        link.click();
      } catch (error) {
        console.error('导出 SVG 失败:', error);
      }
    }
  };

  const lines = characters.split('\n');
  const colors = palettes[palette] || palettes['包豪斯'];
  const currentShape = shapes[shape] || shapes['方形'];
  const currentAngle = cameraAngles[angle] || cameraAngles['右上'];

  return (
    <div className="flex h-screen w-full bg-[#F5F5F7] overflow-hidden font-sans selection:bg-black selection:text-white">
      {/* 3D Stage / Canvas */}
      <main 
        className="relative flex-1 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          backgroundPosition: 'center center'
        }}
      >
        <div ref={canvasRef} className="p-20 flex items-center justify-center">
          <div 
            className="grid gap-3 transition-transform duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)]" 
            style={{ transform: currentAngle, transformStyle: 'preserve-3d' }}
          >
            {lines.map((line, rowIndex) => (
              <div key={rowIndex} className="flex gap-3" style={{ transformStyle: 'preserve-3d' }}>
                {line.split('').map((char, colIndex) => {
                  const color = colors[(rowIndex + colIndex) % colors.length];
                  const charColor = (textColor === '自动' || textColor === 'Auto' as any)
                    ? getContrastColor(color) 
                    : (textColor === '黑色' ? '#000000' : '#FFFFFF');
                    
                  return (
                    <div key={colIndex} className="relative w-20 h-20 group" style={{ transformStyle: 'preserve-3d' }}>
                      {/* Ambient Shadow */}
                      <div
                        className={`absolute inset-0 bg-black/15 blur-xl transition-all duration-500 ${currentShape}`}
                        style={{ transform: `translateZ(-15px) scale(0.95)` }}
                      />
                      {/* Hard Shadow */}
                      <div
                        className={`absolute inset-0 bg-black/20 blur-[2px] transition-all duration-500 ${currentShape}`}
                        style={{ transform: `translateZ(-2px) translate(4px, 4px)` }}
                      />
                      
                      {/* Extrusion layers (Z-Axis) */}
                      {Array.from({ length: thickness }).map((_, i) => (
                        <div
                          key={i}
                          className={`absolute inset-0 border-black transition-all duration-500 ${currentShape}`}
                          style={{
                            borderWidth: `${border}px`,
                            backgroundColor: color,
                            filter: `brightness(${0.6 + (i / thickness) * 0.3})`, // Gradient shading on the sides
                            transform: `translateZ(${i}px)`
                          }}
                        />
                      ))}
                      
                      {/* Top face */}
                      <div
                        className={`absolute inset-0 flex items-center justify-center font-bold text-2xl border-black transition-all duration-500 ${currentShape}`}
                        style={{
                          borderWidth: `${border}px`,
                          backgroundColor: color,
                          color: charColor,
                          transform: `translateZ(${thickness}px)`,
                          fontFamily: "'JetBrains Mono', 'Courier New', monospace",
                          letterSpacing: '-0.05em'
                        }}
                      >
                        {char}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Floating Control Panel */}
      <aside className="absolute left-6 top-6 bottom-6 w-[340px] bg-white/80 backdrop-blur-2xl border border-black/5 shadow-[0_30px_60px_rgba(0,0,0,0.05)] rounded-2xl flex flex-col overflow-hidden z-10">
        <div className="p-6 border-b border-black/5 bg-white/50">
          <h1 className="text-lg font-semibold tracking-tight text-black">Keycap Studio</h1>
          <p className="text-xs text-black/40 font-mono mt-1 uppercase tracking-wider">Parametric Design Tool</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          
          {/* Text Input */}
          <section>
            <label className="block text-[10px] font-mono tracking-widest text-black/40 uppercase mb-3">键帽阵列文本</label>
            <textarea
              className="w-full h-28 p-4 bg-black/[0.02] border border-black/10 rounded-xl text-sm font-mono focus:outline-none focus:border-black/30 focus:bg-white transition-colors resize-none leading-relaxed"
              value={characters}
              onChange={(e) => setCharacters(e.target.value)}
              spellCheck={false}
            />
          </section>

          {/* Shape Selection */}
          <section>
            <label className="block text-[10px] font-mono tracking-widest text-black/40 uppercase mb-3">物理形态</label>
            <div className="flex p-1 bg-black/[0.03] rounded-xl border border-black/5">
              {Object.keys(shapes).map((s) => (
                <button
                  key={s}
                  className={`flex-1 text-center py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                    shape === s ? 'bg-white text-black shadow-sm border border-black/5' : 'text-black/50 hover:text-black'
                  }`}
                  onClick={() => setShape(s as keyof typeof shapes)}
                >
                  {s}
                </button>
              ))}
            </div>
          </section>

          {/* Camera Angle */}
          <section>
            <label className="block text-[10px] font-mono tracking-widest text-black/40 uppercase mb-3">空间视角</label>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(cameraAngles).map((a) => (
                <button
                  key={a}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 border ${
                    angle === a 
                      ? 'bg-black text-white border-black' 
                      : 'bg-white text-black/60 border-black/10 hover:border-black/30 hover:text-black'
                  }`}
                  onClick={() => setAngle(a as keyof typeof cameraAngles)}
                >
                  {a}
                </button>
              ))}
            </div>
          </section>

          {/* Thickness Slider */}
          <section>
            <div className="flex justify-between items-end mb-3">
              <label className="block text-[10px] font-mono tracking-widest text-black/40 uppercase">Z轴立体厚度</label>
              <span className="text-xs font-mono text-black/60">{thickness}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={thickness}
              onChange={(e) => setThickness(Number(e.target.value))}
              className="w-full h-1 bg-black/10 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
            />
          </section>

          {/* Border Slider */}
          <section>
            <div className="flex justify-between items-end mb-3">
              <label className="block text-[10px] font-mono tracking-widest text-black/40 uppercase">描边粗细</label>
              <span className="text-xs font-mono text-black/60">{border}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="6"
              step="1"
              value={border}
              onChange={(e) => setBorder(Number(e.target.value))}
              className="w-full h-1 bg-black/10 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
            />
          </section>

          {/* Text Color */}
          <section>
            <label className="block text-[10px] font-mono tracking-widest text-black/40 uppercase mb-3">字符对比度</label>
            <div className="flex p-1 bg-black/[0.03] rounded-xl border border-black/5">
              {(['自动', '黑色', '白色'] as const).map((t) => (
                <button
                  key={t}
                  className={`flex-1 text-center py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                    textColor === t ? 'bg-white text-black shadow-sm border border-black/5' : 'text-black/50 hover:text-black'
                  }`}
                  onClick={() => setTextColor(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </section>

          {/* Palettes */}
          <section>
            <label className="block text-[10px] font-mono tracking-widest text-black/40 uppercase mb-3">色彩美学</label>
            <div className="grid grid-cols-1 gap-2">
              {Object.entries(palettes).map(([name, colorArray]) => (
                <button
                  key={name}
                  onClick={() => setPalette(name as keyof typeof palettes)}
                  className={`flex items-center justify-between p-2.5 rounded-xl border transition-all duration-200 ${
                    palette === name 
                      ? 'bg-white border-black shadow-sm' 
                      : 'bg-white/50 border-black/5 hover:border-black/20 hover:bg-white'
                  }`}
                >
                  <span className={`text-xs font-medium ${palette === name ? 'text-black' : 'text-black/60'}`}>
                    {name}
                  </span>
                  <div className="flex -space-x-1">
                    {colorArray.slice(0, 5).map((c, i) => (
                      <div 
                        key={i} 
                        className="w-5 h-5 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                    {colorArray.length > 5 && (
                      <div className="w-5 h-5 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[8px] font-bold text-black/50 shadow-sm">
                        +
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </section>

        </div>

        {/* Export Footer */}
        <div className="p-6 border-t border-black/5 bg-white/80 backdrop-blur-md">
          <div className="flex gap-3">
            <button 
              onClick={exportSvg} 
              className="flex-1 bg-white border border-black/10 text-black hover:border-black hover:bg-black/5 px-4 py-3 rounded-xl text-xs font-semibold transition-all duration-200"
            >
              导出 SVG
            </button>
            <button 
              onClick={exportPng} 
              className="flex-1 bg-black text-white hover:bg-black/80 px-4 py-3 rounded-xl text-xs font-semibold shadow-lg shadow-black/20 transition-all duration-200"
            >
              导出 PNG
            </button>
          </div>
        </div>
      </aside>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0,0,0,0.2);
        }
      `}} />
    </div>
  );
}
