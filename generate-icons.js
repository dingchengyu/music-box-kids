/**
 * 图标生成脚本
 * 使用 Canvas 生成 PWA 所需的 192x192 和 512x512 图标
 * 
 * 使用方法：在浏览器控制台运行此脚本，或使用 Node.js + Canvas 库
 * 这里提供 Data URL 格式的图标，可以直接使用
 */

// 图标配置
const ICON_CONFIG = {
  backgroundColor: '#FFD93D',
  primaryColor: '#FF8C42',
  secondaryColor: '#6BCB77',
  accentColor: '#4D96FF'
};

// 生成图标的函数（可在浏览器中运行）
function generateIcon(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  
  // 绘制圆角矩形背景
  const radius = size * 0.2;
  ctx.fillStyle = ICON_CONFIG.backgroundColor;
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, radius);
  ctx.fill();
  
  // 绘制音符图案
  const centerX = size / 2;
  const centerY = size / 2;
  const scale = size / 512;
  
  // 音符主体（橙色）
  ctx.fillStyle = ICON_CONFIG.primaryColor;
  ctx.beginPath();
  // 音符椭圆部分
  ctx.ellipse(centerX - 60 * scale, centerY + 40 * scale, 
              70 * scale, 50 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // 音符竖线
  ctx.fillRect(centerX + 5 * scale, centerY - 120 * scale, 
               25 * scale, 170 * scale);
  
  // 音符尾巴（弯曲）
  ctx.strokeStyle = ICON_CONFIG.primaryColor;
  ctx.lineWidth = 25 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(centerX + 18 * scale, centerY - 120 * scale);
  ctx.quadraticCurveTo(
    centerX + 100 * scale, centerY - 80 * scale,
    centerX + 80 * scale, centerY - 20 * scale
  );
  ctx.stroke();
  
  // 装饰小音符（绿色）
  ctx.fillStyle = ICON_CONFIG.secondaryColor;
  ctx.beginPath();
  ctx.arc(centerX + 80 * scale, centerY - 100 * scale, 25 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(centerX + 95 * scale, centerY - 160 * scale, 12 * scale, 70 * scale);
  
  // 装饰星星（蓝色）
  ctx.fillStyle = ICON_CONFIG.accentColor;
  drawStar(ctx, centerX - 90 * scale, centerY - 80 * scale, 5, 20 * scale, 10 * scale);
  
  return canvas.toDataURL('image/png');
}

// 绘制星星
function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
  let rot = Math.PI / 2 * 3;
  let x = cx;
  let y = cy;
  let step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
  ctx.fill();
}

// 导出 base64 图标数据
const icon192 = generateIcon(192);
const icon512 = generateIcon(512);

console.log('=== 192x192 图标 Base64 ===');
console.log(icon192);
console.log('\n=== 512x512 图标 Base64 ===');
console.log(icon512);
