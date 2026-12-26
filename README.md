# Schooling - Website

Source file: school/index.html (the real app). Root index.html is only a redirect to school/.

Build (Vercel runs this on deploy, or run it yourself):
  node build.js
It writes super/, teacher/ and parent/ (students) index.html and sw.js from school/index.html,
each with its own manifest, icons, title and service worker cache.
Always edit school/index.html, then run node build.js. Do not edit the portal copies by hand.

Home Screen apps:
  School        : https://schooling-d2k7.vercel.app/
  Super admin   : https://schooling-d2k7.vercel.app/super/
  Teacher       : https://schooling-d2k7.vercel.app/teacher/
  Students      : https://schooling-d2k7.vercel.app/parent/   (folder name stays parent so old links work)

Login page "Activation Code": the school admin code is given by Super Admin (shown on each school's "School Admin code" card).
Data is saved in each device's browser. Backup: Settings > Download backup.
