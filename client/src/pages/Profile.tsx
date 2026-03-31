import { trpc } from '@/lib/trpc';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/_core/hooks/useAuth';
import { useState } from 'react';
import { Upload, Edit2, Check, X } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const { data: userProfile } = trpc.user.getProfile.useQuery();
  const { data: certificate } = trpc.certificate.getUserCertificate.useQuery();
  
  const [isEditingNickname, setIsEditingNickname] = useState(false);
  const [nickname, setNickname] = useState(user?.name || '');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const updateNicknameMutation = trpc.user.updateProfile.useMutation({
    onSuccess: () => {
      setIsEditingNickname(false);
    },
  });

  const uploadProfilePictureMutation = trpc.user.uploadProfilePicture.useMutation({
    onSuccess: (data) => {
      setPreviewUrl(data.url);
    },
  });

  const handleSaveNickname = () => {
    if (nickname.trim()) {
      updateNicknameMutation.mutate({ name: nickname });
    }
  };

  const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
        // For now, just show preview. In production, upload to S3
        uploadProfilePictureMutation.mutate({ url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <div className="container py-8 md:py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-5xl font-bold text-neon-cyan neon-glow-cyan mb-8">
            👤 PERFIL DO JOGADOR
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Profile Picture Section */}
            <Card className="neon-border-cyan p-6 md:p-8 bg-card/50 backdrop-blur-sm flex flex-col items-center justify-center">
              <h2 className="text-2xl font-bold text-neon-pink neon-glow-pink mb-6 w-full">Foto de Perfil</h2>
              
              <div className="w-32 h-32 rounded-full bg-neon-cyan/10 border-2 border-neon-cyan/50 flex items-center justify-center mb-6 overflow-hidden">
                {previewUrl ? (
                  <img src={previewUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-neon-cyan text-4xl">👤</span>
                )}
              </div>

              <label className="w-full cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePictureChange}
                  className="hidden"
                />
                <div className="w-full px-4 py-2 bg-black text-white border border-red-600 rounded hover:bg-red-600 transition-colors flex items-center justify-center gap-2 cursor-pointer">
                  <Upload size={18} />
                  Escolher Imagem
                </div>
              </label>
            </Card>

            {/* User Info Section */}
            <Card className="neon-border-cyan p-6 md:p-8 bg-card/50 backdrop-blur-sm">
              <h2 className="text-2xl font-bold text-neon-pink neon-glow-pink mb-4">Informações</h2>
              <div className="space-y-4">
                {/* Nickname Edit */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-neon-cyan">Nickname:</span>
                    {!isEditingNickname && (
                      <button
                        onClick={() => setIsEditingNickname(true)}
                        className="text-neon-cyan hover:text-neon-pink transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                    )}
                  </div>
                  
                  {isEditingNickname ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        className="flex-1 bg-background/50 border border-neon-cyan/30 rounded px-3 py-2 text-foreground focus:outline-none focus:border-neon-cyan"
                        placeholder="Seu nickname"
                      />
                      <button
                        onClick={handleSaveNickname}
                        disabled={updateNicknameMutation.isPending}
                        className="bg-neon-green/20 text-neon-green border border-neon-green/50 rounded px-3 py-2 hover:bg-neon-green/30 transition-colors"
                      >
                        <Check size={18} />
                      </button>
                      <button
                        onClick={() => {
                          setIsEditingNickname(false);
                          setNickname(user?.name || '');
                        }}
                        className="bg-red-600/20 text-red-600 border border-red-600/50 rounded px-3 py-2 hover:bg-red-600/30 transition-colors"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ) : (
                    <p className="text-foreground">{nickname}</p>
                  )}
                </div>

                <p><span className="text-neon-cyan">Email:</span> {user?.email}</p>
                <p><span className="text-neon-cyan">Pontuação:</span> <span className="text-neon-pink font-bold">{userProfile?.score}</span></p>
                <p><span className="text-neon-cyan">Energia:</span> <span className="text-neon-cyan">{userProfile?.energy}/{userProfile?.maxEnergy}</span></p>
              </div>
            </Card>
          </div>

          {certificate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8"
            >
              <Card className="neon-border-green p-6 md:p-8 bg-card/50 backdrop-blur-sm">
                <h2 className="text-2xl font-bold text-neon-green neon-glow-cyan mb-4">🎓 Seu Certificado</h2>
                <p className="text-muted-foreground mb-4">Você completou todos os módulos educacionais!</p>
                <a href={certificate.certificateUrl} target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:text-neon-pink transition-colors">
                  Visualizar Certificado →
                </a>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
