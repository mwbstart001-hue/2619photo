#!/usr/bin/env node

const { Command } = require('commander');
const ejs = require('ejs');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const program = new Command();

program
  .name('edu-site-gen')
  .description('信息科技学科静态网站生成工具')
  .version('1.0.0');

program
  .command('build')
  .description('构建静态网站')
  .option('-t, --title <title>', '网站主标题', '互联网影响新体验')
  .option('-s, --subtitle <subtitle>', '网站副标题', '信息科技课程')
  .option('-o, --output <output>', '输出目录', 'dist')
  .option('-d, --data <data>', '章节数据文件路径')
  .action(async (options) => {
    try {
      console.log('🚀 开始构建静态网站...');
      
      let chaptersData;
      if (options.data && fs.existsSync(options.data)) {
        chaptersData = require(path.resolve(options.data));
      } else {
        chaptersData = require('../data/chapters.js');
      }
      
      const templatePath = path.join(__dirname, '../templates/index.ejs');
      const outputPath = path.join(options.output, 'index.html');
      
      if (!fs.existsSync(options.output)) {
        fs.mkdirSync(options.output, { recursive: true });
      }
      
      const html = await ejs.renderFile(templatePath, {
        title: options.title,
        subtitle: options.subtitle,
        chapters: chaptersData.chapters,
        currentYear: new Date().getFullYear()
      });
      
      fs.writeFileSync(outputPath, html);
      console.log('📄 生成 HTML 文件成功');
      
      if (fs.existsSync(path.join(__dirname, '../src/index.css'))) {
        const cssDir = path.join(options.output, 'css');
        if (!fs.existsSync(cssDir)) {
          fs.mkdirSync(cssDir, { recursive: true });
        }
        fs.copyFileSync(
          path.join(__dirname, '../src/index.css'),
          path.join(cssDir, 'style.css')
        );
        console.log('🎨 复制样式文件成功');
      }
      
      if (fs.existsSync(path.join(__dirname, '../public'))) {
        const publicDir = path.join(options.output, 'public');
        if (!fs.existsSync(publicDir)) {
          fs.mkdirSync(publicDir, { recursive: true });
        }
        copyDir(path.join(__dirname, '../public'), publicDir);
        console.log('📦 复制公共资源成功');
      }
      
      console.log(`\n✅ 网站构建完成！输出目录: ${options.output}`);
      console.log(`📍 主文件: ${path.join(options.output, 'index.html')}`);
      
    } catch (error) {
      console.error('❌ 构建失败:', error.message);
      process.exit(1);
    }
  });

program
  .command('dev')
  .description('启动开发服务器')
  .action(() => {
    try {
      console.log('🚀 启动开发服务器...');
      execSync('npx vite', { stdio: 'inherit' });
    } catch (error) {
      console.error('❌ 启动失败:', error.message);
      process.exit(1);
    }
  });

program
  .command('list')
  .description('列出所有章节')
  .option('-d, --data <data>', '章节数据文件路径')
  .action((options) => {
    let chaptersData;
    if (options.data && fs.existsSync(options.data)) {
      chaptersData = require(path.resolve(options.data));
    } else {
      chaptersData = require('../data/chapters.js');
    }
    
    console.log('\n📚 学习章节列表:');
    chaptersData.chapters.forEach((chapter, index) => {
      console.log(`\n${index + 1}. ${chapter.title}`);
      console.log(`   ${chapter.description}`);
    });
    console.log('');
  });

function copyDir(src, dest) {
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      if (!fs.existsSync(destPath)) {
        fs.mkdirSync(destPath, { recursive: true });
      }
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

program.parse(process.argv);
