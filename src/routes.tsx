import { Navigate, type RouteObject } from 'react-router'
import { AboutSection } from './components/AboutSection'
import { App } from './App'
import { BlogList } from './components/BlogList'
import { BlogPost } from './components/BlogPost'
import { ExperienceTimeline } from './components/ExperienceTimeline'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { portfolio } from './data/portfolio'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: (
          <>
            <AboutSection />
            <SkillsSection />
          </>
        ),
      },
      { path: 'experience', element: <ExperienceTimeline items={portfolio.experience} /> },
      { path: 'projects', element: <ProjectsSection /> },
      { path: 'blogs', element: <BlogList /> },
      { path: 'blogs/:slug', element: <BlogPost /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]
