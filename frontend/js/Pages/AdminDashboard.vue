<template>
  <div class="dashboard-page">
    <div class="dashboard-header">
      <img src="/logo.png" alt="REDMINE" class="logo" />
      <span class="title">REDMINE<br /><span class="desc">mobile project management</span></span>
      <div class="user-info">
        <span>Nguyễn Văn A</span>
        <span class="role">PHP Developer</span>
        <img src="/avatar.png" alt="avatar" class="avatar" />
      </div>
    </div>
    <div class="dashboard-body">
      <aside class="sidebar">
        <ul>
          <li class="active">Projects</li>
          <li>Tasks</li>
          <li>Work Logs</li>
          <li>Performance</li>
          <li>Users</li>
          <li>Positions</li>
          <li>Roles</li>
        </ul>
      </aside>
      <main class="main-content">
        <h2>Projects</h2>
        <div class="projects-grid">
          <div class="project-card">
            <div class="project-title">Jobmatching</div>
            <div class="project-code">PROJ-01</div>
            <div class="pm">PM: PM-01</div>
            <div class="members">Members: <span class="avatars">😀😀😀😀😀</span></div>
            <div class="progress-row">
              <span>Progress:</span>
              <div class="progress-bar"><div class="progress" style="width:25%"></div></div>
              <span>25/100</span>
            </div>
            <div class="progress-row">
              <span>Tasks:</span>
              <div class="progress-bar"><div class="progress" style="width:50%"></div></div>
              <span>50/100</span>
            </div>
            <div class="progress-row">
              <span>Bugs:</span>
              <div class="progress-bar"><div class="progress" style="width:25%"></div></div>
              <span>25/100</span>
            </div>
            <div class="status">Active</div>
            <div class="timeline">Timeline: 01/07/2023 - 30/08/2026</div>
          </div>
          <div class="project-card">Projects</div>
          <div class="project-card">Projects</div>
          <div class="project-card">Projects</div>
          <div class="project-card">Projects</div>
          <div class="project-card">Projects</div>
        </div>
        <div class="pagination">
          <span>Total 85 items</span>
          <span class="pages">&lt; 1 2 3 4 5 <b>6</b> 7 8 9 20 &gt;</span>
          <select><option>10 / page</option></select>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
// Đây là giao diện mẫu, bạn có thể thay đổi dữ liệu động sau
</script>

<style scoped>
.dashboard-page { background:#eaf2fb; min-height:100vh; }
.dashboard-header { display:flex; align-items:center; justify-content:space-between; background:#fff; padding:16px 32px; box-shadow:0 2px 8px rgba(0,0,0,0.04); }
.logo { height:40px; margin-right:12px; }
.title { font-weight:700; color:#e53935; font-size:22px; }
.title .desc { color:#888; font-size:12px; font-weight:400; display:block; }
.user-info { display:flex; align-items:center; gap:8px; }
.user-info .role { color:#888; font-size:13px; margin-left:8px; }
.avatar { width:32px; height:32px; border-radius:50%; }
.dashboard-body { display:flex; }
.sidebar { width:180px; background:#fff; padding:24px 0; box-shadow:2px 0 8px rgba(0,0,0,0.03); }
.sidebar ul { list-style:none; padding:0; margin:0; }
.sidebar li { padding:12px 24px; color:#1976d2; font-weight:500; cursor:pointer; border-radius:6px; margin-bottom:4px; }
.sidebar li.active { background:#eaf2fb; color:#e53935; }
.main-content { flex:1; padding:32px; }
.projects-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:24px; }
.project-card { background:#fff; border-radius:12px; box-shadow:0 2px 8px rgba(0,0,0,0.04); padding:24px; min-height:180px; font-size:18px; }
.project-title { font-weight:700; color:#1976d2; font-size:20px; }
.project-code, .pm, .members, .timeline { font-size:14px; color:#888; margin-top:4px; }
.progress-row { display:flex; align-items:center; gap:8px; margin-top:8px; font-size:14px; }
.progress-bar { background:#eee; border-radius:8px; width:80px; height:8px; overflow:hidden; }
.progress { background:#e53935; height:8px; border-radius:8px; }
.status { background:#4caf50; color:#fff; border-radius:8px; padding:2px 12px; font-size:13px; display:inline-block; margin-top:8px; }
.pagination { margin-top:32px; display:flex; align-items:center; gap:16px; font-size:15px; }
.pages b { color:#e53935; font-weight:700; }
</style>
