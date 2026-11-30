import Archive from './components/Archive.jsx';
import Cover from './components/Cover.jsx';
import Cinematic from './components/Cinematic.jsx';
import Desk from './components/Desk.jsx';
import Ending from './components/Ending.jsx';
import Intro from './components/Intro.jsx';
import { useGame } from './hooks/useGame.js';
import { useSound } from './hooks/useSound.js';

export default function App() {
  const game = useGame();
  const { play } = useSound(game.state.sound);
  game.playRef.current = play;

  if (game.state.phase === 'cover') {
    return (
      <Cover
        onStart={() => {
          play('open');
          game.start();
        }}
      />
    );
  }

  if (game.state.phase === 'transition') {
    return (
      <Cinematic file={game.file} destination={game.state.afterTransition} onDone={game.finishTransition} />
    );
  }

  if (game.state.phase === 'archive') {
    return <Archive saves={game.state.saves} onOpen={game.openCase} />;
  }

  if (game.state.phase === 'intro' && game.file) {
    return (
      <Intro
        file={game.file}
        onBegin={() => {
          play('paper');
          game.beginCase();
        }}
      />
    );
  }

  if (game.state.phase === 'ending' && game.file) {
    return (
      <Ending
        file={game.file}
        state={game.state}
        onRetry={game.retryAccusation}
        onArchive={game.backToArchive}
        onReplay={game.resetCase}
      />
    );
  }

  if (!game.file) return <Archive saves={game.state.saves} onOpen={game.openCase} />;

  return <Desk key={game.file.id} game={game} play={play} />;
}
