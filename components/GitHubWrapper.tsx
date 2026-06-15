import About from './About';
import { getGitHubStats } from '@/lib/github';

export default async function GitHubWrapper() {
  const stats = await getGitHubStats();
  return <About stats={stats} />;
}
