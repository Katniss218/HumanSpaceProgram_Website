import React, { useEffect, useState } from 'react';
import { Download as DownloadIcon, ExternalLink, MessageCircle, Star, BarChart, History, AlertTriangle } from 'lucide-react';
import { DOWNLOAD_OPTIONS, DOWNLOAD_EXTRAS } from '../constants';
import { Container } from '../components/ui/Container';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageHeader, BodyText, Clarification, NormalText } from '../components/ui/Typography';
import { ActionItem } from '../components/ui/ActionItem';
import { fetchRepoStats, RepoStats } from '../services/githubService';
import { activeDownloadProvider, DownloadRelease, DownloadArtifact, OS } from '../services/downloadProvider';
import SystemRequirements from '../components/features/SystemRequirements';
import { Modal } from '../components/ui/Modal';
import { formatDate } from '../utils/dateUtils';

const Download: React.FC = () => {
  const [latestRelease, setLatestRelease] = useState<DownloadRelease | null>(null);
  const [allReleases, setAllReleases] = useState<DownloadRelease[]>([]);
  const [stats, setStats] = useState<RepoStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [showOlderModal, setShowOlderModal] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [latest, all, statsData] = await Promise.all([
          activeDownloadProvider.getLatestRelease(),
          activeDownloadProvider.getReleases(),
          fetchRepoStats('Katniss218', 'HumanSpaceProgram')
        ]);
        setLatestRelease(latest);
        setAllReleases(all);
        setStats(statsData);
      } catch (error) {
        console.error("Failed to load download data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const getDownloadInfo = (os: string): DownloadArtifact | null => {
    if (!latestRelease) return null;
    const osLower = os.toLowerCase();
    let targetOS: OS = 'Unknown';
    if (osLower.includes('windows')) targetOS = 'Windows';
    else if (osLower.includes('mac')) targetOS = 'macOS';
    else if (osLower.includes('linux')) targetOS = 'Linux';

    return latestRelease.artifacts.find(a => a.os === targetOS) || null;
  };

  return (
    <div className="min-h-screen">
      <PageHeader 
        title="Light That Candle"
        subtitle="Get the latest builds and join the mission."
      />

      <Container className="pb-24 relative z-10">
        
        {/* Development Warning Banner */}
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 mb-12 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-yellow-500 shrink-0 mt-1" />
          <div>
            <h4 className="text-yellow-500 font-bold uppercase tracking-wider mb-1">Early Access / In Development</h4>
            <BodyText className="text-yellow-200/80 text-sm">
              Human Space Program is currently in active development. Builds may be unstable, contain bugs, or be missing features. 
              Save data compatibility between versions is not guaranteed. Proceed with curiosity.
            </BodyText>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-24">
          {/* Left Column: Builds */}
          <div className="lg:col-span-7 flex">
            <Card className="w-full flex flex-col">
              <CardHeader 
                title="Downloads" 
                subtitle={latestRelease ? `Latest Release: ${latestRelease.version} • ${formatDate(latestRelease.releaseDate)}` : 'Fetching latest release...'}
              />

              <div className="space-y-3 flex-grow">
                {DOWNLOAD_OPTIONS.map((option, index) => {
                  const info = getDownloadInfo(option.os);
                  const isAvailable = !!info;
                  
                  return (
                    <ActionItem
                      key={index}
                      href={isAvailable ? info.downloadUrl : undefined}
                      icon={option.icon}
                      title={option.os}
                      description={
                        isAvailable 
                          ? `${latestRelease?.version} • ${(info.sizeBytes / (1024 * 1024)).toFixed(1)} MB` 
                          : "Build not available for this platform yet."
                      }
                      rightIcon={isAvailable ? <DownloadIcon /> : <span className="text-xs font-mono text-gray-500 uppercase">Unavailable</span>}
                      disabled={!isAvailable}
                    />
                  );
                })}
              </div>

              {/* Quick Start Tip */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold text-white uppercase tracking-widest">Quick Start</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-mono text-gray-400">1</div>
                  <span className="text-xs text-gray-300">Download .zip</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-mono text-gray-400">2</div>
                  <span className="text-xs text-gray-300">Extract All <span className="text-space-accent font-bold">(!)</span></span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-mono text-gray-400">3</div>
                  <span className="text-xs text-gray-300">Run .exe</span>
                </div>
              </div>
              <p className="mt-4 text-[11px] text-gray-500 leading-relaxed italic">
                HSP is portable. Always extract the zip before running to avoid asset loading errors.
              </p>

              <div className="mt-6 pt-6 border-t border-white/5">
                <Button 
                  variant="outline" 
                  className="w-full flex items-center justify-center gap-2"
                  onClick={() => setShowOlderModal(true)}
                >
                  <History className="w-4 h-4" /> View Older Downloads
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column: Resources & Support */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Card className="flex-grow">
              <CardHeader title="Modding Stuffs & Community" />
              <div className="space-y-3 mb-10">

                {/* Repo Stats Bar */}
                {stats && (
                  <div className="flex flex-wrap gap-8 mb-3 justify-center md:justify-start">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-space-800 rounded-lg text-yellow-500">
                        <Star size={16} />
                      </div>
                      <div>
                        <Clarification className="block">GitHub Stars</Clarification>
                        <NormalText className="text-white font-bold">{stats.stars.toLocaleString()}</NormalText>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-space-800 rounded-lg text-space-accent">
                        <BarChart size={16} />
                      </div>
                      <div>
                        <Clarification className="block">Total Downloads</Clarification>
                        <NormalText className="text-white font-bold">{stats.totalDownloads.toLocaleString()}</NormalText>
                      </div>
                    </div>
                  </div>
                )}
                
                {DOWNLOAD_EXTRAS.map((extra, index) => (
                  <ActionItem
                    key={index}
                    href={extra.link}
                    icon={extra.icon}
                    title={extra.label}
                    description={extra.description}
                    rightIcon={<ExternalLink />}
                  />
                ))}
              </div>
              
              <div className="pt-8 border-t border-white/5">
                <BodyText className="text-sm mb-6 opacity-70">
                  Stuck on a bug? Come hang out with us, we don't bite (hopefully).
                </BodyText>
                <Button className="w-full flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Join the Discord
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* System Requirements */}
        <SystemRequirements />
      </Container>

      {/* Older Downloads Modal */}
      <Modal
        isOpen={showOlderModal}
        onClose={() => setShowOlderModal(false)}
        title="Older Downloads"
      >
        <div className="space-y-6">
          <BodyText className="text-sm opacity-80">
            Previous versions of Human Space Program. Note that older versions may contain bugs that have since been fixed, and might not be compatible with the latest mods.
          </BodyText>
          
          <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-3 scrollbar-thin scrollbar-thumb-white/10">
            {allReleases.slice(1).map((release) => (
              <div key={release.id} className="bg-space-800/50 border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-space-800 transition-colors">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <NormalText className="font-bold text-white">{release.version}</NormalText>
                    {release.isPrerelease && (
                      <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-500 text-[10px] font-bold uppercase tracking-wider rounded-full">Pre-release</span>
                    )}
                  </div>
                  <Clarification>{formatDate(release.releaseDate)}</Clarification>
                </div>
                <Button 
                  variant="outline" 
                  size="small"
                  onClick={() => window.open(release.url, '_blank')}
                  className="shrink-0"
                >
                  View Release
                </Button>
              </div>
            ))}
            
            {allReleases.length <= 1 && (
              <div className="text-center py-8 text-gray-500 italic">
                No older releases found.
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-white/5 flex justify-between items-center">
            <Clarification>Powered by {activeDownloadProvider.name}</Clarification>
            <Button 
              onClick={() => window.open(activeDownloadProvider.indexUrl, '_blank')}
              className="flex items-center gap-2"
            >
              View All on {activeDownloadProvider.name} <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Download;