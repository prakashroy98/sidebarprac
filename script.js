
    (function(){
      const sidebar=document.getElementById('sidebar');
      const compactToggle=document.getElementById('compactToggle');
      const themeToggle=document.getElementById('themeToggle');
      const themeIcon=document.getElementById('themeIcon');
      const searchInput=document.getElementById('searchInput');

      const savedTheme=localStorage.getItem('sidebar-theme');
      const savedCompact=localStorage.getItem('sidebar-compact');
      if(savedTheme==='dark')document.documentElement.classList.add('dark');
      if(savedCompact==='true')sidebar.classList.add('compact');

      compactToggle.addEventListener('click',()=>{
        const is=sidebar.classList.toggle('compact');
        localStorage.setItem('sidebar-compact',String(is));
      });

      themeToggle.addEventListener('click',()=>{
        const isDark=document.documentElement.classList.toggle('dark');
        localStorage.setItem('sidebar-theme',isDark?'dark':'light');
      });

      searchInput.addEventListener('input',()=>{
        const q=searchInput.value.toLowerCase();
        document.querySelectorAll('.nav .item').forEach(it=>{
          const txt=it.textContent.toLowerCase();
          it.style.display=txt.includes(q)?'flex':'none';
        });
      });
    })();
