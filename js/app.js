/* =========================================================================
   UN UNIVERSO PARA TI, CORAZÓN · MOTOR INTERACTIVO DE 8 ESCENAS
   ========================================================================= */
(function () {
    'use strict';

    const CFG = window.BIRTHDAY_CONFIG;
    const hasFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---------------------------------------------------------------------
    // UTILIDADES: Toast y Destellos dorados / lila
    // ---------------------------------------------------------------------
    function showToast(msg) {
        const el = document.createElement('div');
        el.className = 'toast-msg';
        el.textContent = msg;
        document.body.appendChild(el);
        requestAnimationFrame(() => el.classList.add('show'));
        setTimeout(() => {
            el.classList.remove('show');
            setTimeout(() => el.remove(), 360);
        }, 3200);
    }

    function burstSparks(originY = 0.65, count = 48) {
        if (reducedMotion) return;
        const colors = ['#F5D08A', '#FFF8E7', '#DC95FF', '#FFBEFB', '#FFBE6B'];
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const p = document.createElement('div');
                p.className = 'confetti-spark';
                const size = Math.random() * 6.5 + 3.5;
                const color = colors[Math.floor(Math.random() * colors.length)];
                const isDiamond = Math.random() > 0.45;
                p.style.width = `${size}px`;
                p.style.height = `${isDiamond ? size : size * 1.45}px`;
                p.style.borderRadius = isDiamond ? '2px' : '50%';
                p.style.background = color;
                p.style.boxShadow = `0 0 12px ${color}`;
                p.style.left = '50vw';
                p.style.top = `${originY * 100}vh`;
                document.body.appendChild(p);

                const dx = (Math.random() - 0.5) * window.innerWidth * 0.92;
                const dy = -Math.random() * window.innerHeight * 0.72 - 50;
                const rot = Math.random() * 420;
                p.animate([
                    { transform: 'translate(0,0) rotate(0deg) scale(0)', opacity: 1 },
                    { transform: `translate(${dx * 0.5}px, ${dy * 0.55}px) rotate(${rot}deg) scale(1)`, opacity: 1, offset: 0.45 },
                    { transform: `translate(${dx}px, ${dy + 110}px) rotate(${rot * 1.8}deg) scale(0)`, opacity: 0 }
                ], {
                    duration: Math.random() * 1300 + 1250,
                    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    fill: 'forwards'
                });
                setTimeout(() => p.remove(), 2700);
            }, i * 18);
        }
    }

    // ---------------------------------------------------------------------
    // POLVO DORADO AMBIENTAL + PARALLAX SUTIL + CURSOR PC
    // ---------------------------------------------------------------------
    (function initStardust() {
        const layer = document.getElementById('stardustLayer');
        if (!layer || reducedMotion) return;
        const count = window.innerWidth < 768 ? 12 : 24;
        for (let i = 0; i < count; i++) {
            const m = document.createElement('span');
            m.className = 'mote';
            const size = Math.random() * 4.2 + 2.2;
            const isGold = Math.random() > 0.4;
            m.style.left = `${Math.random() * 100}vw`;
            m.style.width = `${size}px`;
            m.style.height = `${size}px`;
            m.style.background = isGold ? '#F5D08A' : '#DC95FF';
            m.style.boxShadow = `0 0 10px ${isGold ? 'rgba(245,208,138,0.8)' : 'rgba(220,149,255,0.75)'}`;
            m.style.animationDuration = `${Math.random() * 12 + 12}s`;
            m.style.animationDelay = `-${Math.random() * 18}s`;
            layer.appendChild(m);
        }
    })();

    // Parallax sutil al hacer scroll
    const ambientStage = document.getElementById('ambientStage');
    if (ambientStage && !reducedMotion) {
        let parallaxTicking = false;
        window.addEventListener('scroll', () => {
            if (parallaxTicking) return;
            parallaxTicking = true;
            requestAnimationFrame(() => {
                const offset = Math.min(24, window.scrollY * 0.04);
                ambientStage.style.transform = `translate3d(0, ${-offset}px, 0)`;
                parallaxTicking = false;
            });
        }, { passive: true });
    }

    if (hasFinePointer) {
        const dot = document.getElementById('cursorDot');
        const glow = document.getElementById('cursorGlow');
        let mx = window.innerWidth / 2, my = window.innerHeight / 2;
        let cx = mx, cy = my;
        document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
        (function tickCursor() {
            cx += (mx - cx) * 0.16;
            cy += (my - cy) * 0.16;
            if (dot && glow) {
                dot.style.left = `${cx}px`; dot.style.top = `${cy}px`;
                glow.style.left = `${cx}px`; glow.style.top = `${cy}px`;
            }
            requestAnimationFrame(tickCursor);
        })();
        const sel = 'a, button, input, [role="button"], canvas';
        document.addEventListener('mouseover', e => { if (e.target.closest(sel)) dot?.classList.add('hover'); });
        document.addEventListener('mouseout', e => { if (e.target.closest(sel)) dot?.classList.remove('hover'); });
    }

    // ---------------------------------------------------------------------
    // MOTOR DE NAVEGACIÓN DE LAS 8 ESCENAS
    // ---------------------------------------------------------------------
    let currentScene = 1;
    let universeUnlocked = false;
    const visitedScenes = new Set([1]);

    function goToScene(num) {
        const n = Math.max(1, Math.min(8, Number(num)));
        currentScene = n;
        visitedScenes.add(n);
        document.body.dataset.scene = String(n);

        if (n > 1 && !universeUnlocked) {
            universeUnlocked = true;
            document.body.classList.remove('intro-locked');
            document.getElementById('storyHeader')?.setAttribute('aria-hidden', 'false');
        }

        document.querySelectorAll('.story-scene').forEach(sec => {
            sec.classList.toggle('active', Number(sec.dataset.sceneId) === n);
        });
        document.querySelectorAll('.rail-pill').forEach(pill => {
            const idx = Number(pill.dataset.goScene);
            pill.classList.toggle('active', idx === n);
            pill.classList.toggle('visited', visitedScenes.has(idx) && idx !== n);
            if (idx === n) pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        });

        const fill = document.getElementById('storyProgressFill');
        if (fill) fill.style.width = `${(n / 8) * 100}%`;

        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (n === 4) ensureAlbumReady();
        if (n === 8) {
            setTimeout(() => {
                resizeLanternCanvas();
                startLanternLoop();
            }, 50);
        } else {
            stopLanternLoop();
        }
    }
    window.goToScene = goToScene;

    document.querySelectorAll('.rail-pill').forEach(btn => {
        btn.addEventListener('click', () => goToScene(btn.dataset.goScene));
    });

    // ---------------------------------------------------------------------
    // SISTEMA DE MÚSICA CON FADE SUAVE + PLAYLIST DESPLEGABLE (7 CANCIONES)
    // ---------------------------------------------------------------------
    const playerAudio = document.getElementById('playerAudio');
    const musicDock = document.getElementById('musicDock');
    const playlistDrawer = document.getElementById('playlistDrawer');
    const playlistList = document.getElementById('playlistList');
    const playlistCount = document.getElementById('playlistCount');
    const barPlayBtn = document.getElementById('barPlayBtn');
    const barTrackTitle = document.getElementById('barTrackTitle');
    const barTrackSub = document.getElementById('barTrackSub');
    const barProgressFill = document.getElementById('barProgressFill');
    const barEq = document.getElementById('barEq');

    const PLAYLIST = CFG.birthdaySpecialSong && CFG.birthdaySpecialSong.enabled
        ? [CFG.birthdaySpecialSong, ...CFG.playlist]
        : [...CFG.playlist];

    let trackIdx = 0;
    let loadedIdx = -1;
    let userPaused = false;
    let fadeTimer = null;

    const ICON_PLAY = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>`;
    const ICON_PAUSE = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`;

    function fadeVolumeTo(targetVol, durationMs = 750) {
        if (fadeTimer) clearInterval(fadeTimer);
        const startVol = playerAudio.volume;
        const steps = 16;
        let step = 0;
        fadeTimer = setInterval(() => {
            step++;
            const ratio = Math.min(1, step / steps);
            playerAudio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * ratio));
            if (step >= steps) { clearInterval(fadeTimer); fadeTimer = null; }
        }, Math.max(18, durationMs / steps));
    }

    function renderPlaylist() {
        if (!playlistList) return;
        if (playlistCount) playlistCount.textContent = `${PLAYLIST.length} canciones`;
        const isPlaying = !playerAudio.paused && !playerAudio.ended;
        playlistList.innerHTML = PLAYLIST.map((t, i) => {
            const active = i === trackIdx;
            const num = String(i + 1).padStart(2, '0');
            return `
                <li>
                    <button class="playlist-item ${active ? 'active' : ''}" type="button" onclick="selectTrack(${i})">
                        <span class="playlist-num">${num}</span>
                        <span class="playlist-meta">
                            <span class="playlist-song">${t.title}</span>
                            <span class="playlist-artist">${t.artist}</span>
                        </span>
                        ${active ? `<span class="playlist-state">${isPlaying ? 'Sonando' : 'Pausa'}</span>` : ''}
                    </button>
                </li>
            `;
        }).join('');
    }

    function updateMusicUI() {
        const t = PLAYLIST[trackIdx] || PLAYLIST[0];
        const isPlaying = !playerAudio.paused && !playerAudio.ended;
        if (barPlayBtn) barPlayBtn.innerHTML = isPlaying ? ICON_PAUSE : ICON_PLAY;
        if (barTrackTitle) barTrackTitle.textContent = t.title;
        if (barTrackSub) barTrackSub.textContent = isPlaying ? t.artist : (userPaused ? 'En pausa' : 'Toca para escuchar');
        if (barEq) barEq.classList.toggle('playing', isPlaying);
        renderPlaylist();
    }

    async function playTrack(idx, withFade = true) {
        const total = PLAYLIST.length;
        trackIdx = ((idx % total) + total) % total;
        const t = PLAYLIST[trackIdx];
        const isNew = loadedIdx !== trackIdx;

        if (isNew) {
            loadedIdx = trackIdx;
            playerAudio.src = encodeURI(t.src);
            playerAudio.load();
        }
        if (isNew && t.startAt) {
            const seek = () => { try { playerAudio.currentTime = t.startAt; } catch {} };
            if (playerAudio.readyState >= 1) seek();
            else playerAudio.addEventListener('loadedmetadata', seek, { once: true });
        }

        const targetVol = t.volume ?? 0.85;
        playerAudio.volume = withFade ? 0.05 : targetVol;

        try {
            await playerAudio.play();
            userPaused = false;
            if (withFade) fadeVolumeTo(targetVol, 850);
            updateMusicUI();
            return true;
        } catch {
            updateMusicUI();
            return false;
        }
    }

    window.togglePlayPause = async function () {
        if (playerAudio.paused) { userPaused = false; await playTrack(trackIdx, true); }
        else { userPaused = true; playerAudio.pause(); updateMusicUI(); }
    };
    window.nextTrack = async function () {
        userPaused = false;
        await playTrack(trackIdx + 1, true);
        showToast(`Sonando: ${PLAYLIST[trackIdx].title}`);
    };
    window.selectTrack = async function (idx) {
        userPaused = false;
        await playTrack(idx, true);
        setTimeout(() => togglePlaylistDrawer(false), 180);
    };
    window.seekAudio = function (e) {
        e.stopPropagation();
        const el = document.getElementById('barProgressTrack');
        if (!el || !playerAudio.duration) return;
        const rect = el.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        playerAudio.currentTime = ratio * playerAudio.duration;
    };
    function togglePlaylistDrawer(force = null) {
        if (!musicDock || !playlistDrawer) return;
        const open = force !== null ? force : !musicDock.classList.contains('drawer-open');
        musicDock.classList.toggle('drawer-open', open);
        playlistDrawer.setAttribute('aria-hidden', String(!open));
        if (open) renderPlaylist();
    }
    window.togglePlaylistDrawer = togglePlaylistDrawer;

    document.addEventListener('pointerdown', e => {
        if (musicDock?.classList.contains('drawer-open') && !e.target.closest('#musicDock')) {
            togglePlaylistDrawer(false);
        }
    });

    playerAudio.addEventListener('ended', () => { if (!userPaused) playTrack(trackIdx + 1, true); });
    playerAudio.addEventListener('timeupdate', () => {
        if (!barProgressFill) return;
        const pct = playerAudio.duration ? (playerAudio.currentTime / playerAudio.duration) * 100 : 0;
        barProgressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    });
    playerAudio.addEventListener('play', updateMusicUI);
    playerAudio.addEventListener('pause', updateMusicUI);
    renderPlaylist();

    window.playBirthdaySpecial = async function () {
        const specialIdx = PLAYLIST.findIndex(t => t.id === 'cumpleanos');
        const fallbackIdx = PLAYLIST.findIndex(t => t.id === 'arrullo');
        const target = specialIdx >= 0 ? specialIdx : (fallbackIdx >= 0 ? fallbackIdx : 0);
        await playTrack(target, true);
        showToast(`Sonando: ${PLAYLIST[target].title}`);
    };

    // ---------------------------------------------------------------------
    // 01 · LA INVITACIÓN (APERTURA DEL SOBRE + INICIO DE MÚSICA)
    // ---------------------------------------------------------------------
    let inviteOpening = false;
    window.openInvitation = function () {
        if (inviteOpening) return;
        inviteOpening = true;
        const env = document.getElementById('inviteEnvelope');
        env?.classList.add('opening');
        burstSparks(0.55, 55);
        if (playerAudio.paused) playTrack(0, true);

        setTimeout(() => {
            universeUnlocked = true;
            document.body.classList.remove('intro-locked');
            document.getElementById('storyHeader')?.setAttribute('aria-hidden', 'false');
            goToScene(2);
            setTimeout(() => {
                env?.classList.remove('opening');
                inviteOpening = false;
            }, 600);
        }, 920);
    };

    // ---------------------------------------------------------------------
    // 02 · HOY ES TU DÍA (VELAS 23 + CUENTA REGRESIVA / RELOJ DE VIDA)
    // ---------------------------------------------------------------------
    const cakeStage = document.getElementById('cakeStage');
    const holdBtn = document.getElementById('holdBlowBtn');
    const holdFill = document.getElementById('holdFill');
    const holdLabel = document.getElementById('holdLabel');
    const micBtn = document.getElementById('micBlowBtn');
    const micBtnLabel = document.getElementById('micBtnLabel');
    const micStatus = document.getElementById('micStatus');
    const candleControls = document.getElementById('candleControls');
    const candleWishReveal = document.getElementById('candleWishReveal');

    let candlesOut = false;
    let holdPct = 0;
    let holdTimer = null;
    let micStream = null;
    let micRaf = null;

    function extinguishCandles() {
        if (candlesOut) return;
        candlesOut = true;
        stopHold();
        stopMic();
        cakeStage?.classList.remove('blowing');
        cakeStage?.classList.add('extinguished');
        document.body.classList.add('candles-out');
        if (candleControls) candleControls.hidden = true;
        if (candleWishReveal) candleWishReveal.hidden = false;
        burstSparks(0.42, 62);
        if (playerAudio.paused) playTrack(0, true);
    }

    function stopHold() {
        if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
        holdBtn?.classList.remove('pressing');
        cakeStage?.classList.remove('blowing');
        if (!candlesOut) {
            holdPct = 0;
            if (holdFill) holdFill.style.width = '0%';
            if (holdLabel) holdLabel.textContent = 'Mantén presionado o toca las velas';
        }
    }

    function startHold(e) {
        if (candlesOut) return;
        e.preventDefault();
        holdBtn.classList.add('pressing');
        cakeStage.classList.add('blowing');
        holdLabel.textContent = 'Soplando las velas...';
        if (holdTimer) clearInterval(holdTimer);
        holdTimer = setInterval(() => {
            holdPct = Math.min(100, holdPct + 5.5);
            holdFill.style.width = `${holdPct}%`;
            if (holdPct >= 100) extinguishCandles();
        }, 42);
    }

    if (holdBtn) {
        holdBtn.addEventListener('pointerdown', startHold);
        holdBtn.addEventListener('pointerup', stopHold);
        holdBtn.addEventListener('pointerleave', stopHold);
        holdBtn.addEventListener('pointercancel', stopHold);
    }
    if (cakeStage) {
        cakeStage.addEventListener('click', () => {
            if (!candlesOut) extinguishCandles();
        });
    }

    function stopMic() {
        if (micRaf) { cancelAnimationFrame(micRaf); micRaf = null; }
        if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; }
    }

    if (micBtn) {
        micBtn.addEventListener('click', async () => {
            if (candlesOut) return;
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                micStatus.textContent = 'Toca directamente las velas del pastel para apagarlas.';
                return;
            }
            try {
                micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                const ctx = new AudioCtx();
                const src = ctx.createMediaStreamSource(micStream);
                const analyser = ctx.createAnalyser();
                analyser.fftSize = 512;
                src.connect(analyser);
                const data = new Uint8Array(analyser.frequencyBinCount);
                micBtnLabel.textContent = 'Escuchando... ¡sopla ahora!';
                micStatus.textContent = 'Acerca tu celular y sopla suavemente sobre el micrófono.';
                let blowFrames = 0;

                const listen = () => {
                    if (candlesOut) { ctx.close().catch(() => {}); return; }
                    analyser.getByteFrequencyData(data);
                    let sum = 0;
                    for (let i = 0; i < 64; i++) sum += data[i];
                    if (sum / 64 > 44) {
                        blowFrames += 2;
                        cakeStage.classList.add('blowing');
                        holdPct = Math.min(100, blowFrames * 4.5);
                        if (holdFill) holdFill.style.width = `${holdPct}%`;
                    } else {
                        blowFrames = Math.max(0, blowFrames - 0.6);
                        cakeStage.classList.remove('blowing');
                    }
                    if (blowFrames >= 22) {
                        ctx.close().catch(() => {});
                        extinguishCandles();
                        return;
                    }
                    micRaf = requestAnimationFrame(listen);
                };
                listen();
            } catch {
                micStatus.textContent = 'Sin permiso de micrófono: toca directamente las velas para apagarlas.';
            }
        });
    }

    // Reloj de vida + celebración automática del 8 de diciembre de 2026
    (function initClock() {
        const birthMs = new Date(CFG.birthDateISO).getTime();
        const celebMs = new Date(CFG.celebrationDateISO).getTime();
        const elY = document.getElementById('clkYears');
        const elD = document.getElementById('clkDays');
        const elH = document.getElementById('clkHours');
        const elM = document.getElementById('clkMins');
        const elS = document.getElementById('clkSecs');
        const foot = document.getElementById('clockFootnote');
        const label = document.getElementById('clockBannerLabel');

        function tick() {
            const now = Date.now();
            const diffSec = Math.max(0, Math.floor((now - birthMs) / 1000));
            const totalDays = Math.floor(diffSec / 86400);
            if (elY) elY.textContent = String(CFG.age);
            if (elD) elD.textContent = totalDays.toLocaleString('es-MX');
            if (elH) elH.textContent = String(Math.floor((diffSec % 86400) / 3600)).padStart(2, '0');
            if (elM) elM.textContent = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
            if (elS) elS.textContent = String(diffSec % 60).padStart(2, '0');

            if (now < celebMs) {
                const rem = Math.floor((celebMs - now) / 1000);
                const rh = Math.floor(rem / 3600);
                const rm = Math.floor((rem % 3600) / 60);
                const rs = rem % 60;
                if (label) label.textContent = 'Cuenta regresiva para tus 23 · y tu tiempo iluminando el mundo';
                if (foot) foot.textContent = `Faltan ${rh}h ${String(rm).padStart(2, '0')}m ${String(rs).padStart(2, '0')}s para tu 8 de diciembre`;
            } else {
                if (label) label.textContent = 'Hoy celebramos tus 23 años iluminando el mundo';
                if (foot) foot.textContent = 'Feliz cumpleaños, Corazón · 8 de diciembre de 2026';
            }
        }
        tick();
        setInterval(tick, 1000);
    })();

    // ---------------------------------------------------------------------
    // 03 · UN JARDÍN PARA TI (FLORES LUMINOSAS + PÉTALOS SECRETOS)
    // ---------------------------------------------------------------------
    const discoveredFlowers = new Set();
    let activeFlowerIdx = -1;

    function buildFlowerSvg(isSecret, idx) {
        const petalFill = isSecret ? '#F5D08A' : (idx % 2 === 0 ? '#DC95FF' : '#FFBEFB');
        const centerFill = isSecret ? '#FFF8E7' : '#F5D08A';
        return `
            <svg class="flower-svg" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                <circle cx="40" cy="40" r="28" fill="${petalFill}" fill-opacity="0.14"/>
                <g fill="${petalFill}" fill-opacity="0.82">
                    <ellipse cx="40" cy="21" rx="8" ry="14"/>
                    <ellipse cx="40" cy="59" rx="8" ry="14"/>
                    <ellipse cx="21" cy="40" rx="14" ry="8"/>
                    <ellipse cx="59" cy="40" rx="14" ry="8"/>
                    <ellipse cx="26.5" cy="26.5" rx="8" ry="13" transform="rotate(-45 26.5 26.5)" fill-opacity="0.62"/>
                    <ellipse cx="53.5" cy="26.5" rx="8" ry="13" transform="rotate(45 53.5 26.5)" fill-opacity="0.62"/>
                    <ellipse cx="26.5" cy="53.5" rx="8" ry="13" transform="rotate(45 26.5 53.5)" fill-opacity="0.62"/>
                    <ellipse cx="53.5" cy="53.5" rx="8" ry="13" transform="rotate(-45 53.5 53.5)" fill-opacity="0.62"/>
                </g>
                <circle cx="40" cy="40" r="9" fill="${centerFill}"/>
            </svg>
        `;
    }

    (function initGarden() {
        const meadow = document.getElementById('gardenMeadow');
        if (!meadow) return;
        meadow.innerHTML = CFG.garden.map((fl, i) => `
            <button class="flower-btn ${fl.secret ? 'secret' : ''}" type="button" role="listitem" data-flower="${i}">
                ${buildFlowerSvg(fl.secret, i)}
                <span class="flower-label">${fl.label}</span>
            </button>
        `).join('');

        meadow.querySelectorAll('.flower-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const i = Number(btn.dataset.flower);
                activeFlowerIdx = i;
                discoveredFlowers.add(i);
                const fl = CFG.garden[i];

                meadow.querySelectorAll('.flower-btn').forEach((b, idx) => {
                    b.classList.toggle('active', idx === i);
                    b.classList.toggle('discovered', discoveredFlowers.has(idx));
                });

                document.getElementById('gardenCounter').textContent = `${discoveredFlowers.size} / ${CFG.garden.length} flores iluminadas`;
                document.getElementById('flowerCardTag').textContent = fl.secret ? 'Mensaje secreto descubierto' : `Razón ${String(i + 1).padStart(2, '0')}`;
                document.getElementById('flowerCardTitle').textContent = fl.title;
                document.getElementById('flowerCardText').textContent = fl.text;

                const card = document.getElementById('flowerCard');
                card.classList.remove('pop');
                void card.offsetWidth;
                card.classList.add('pop');
                if (window.innerWidth < 768) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
                if (fl.secret) burstSparks(0.55, 28);
            });
        });
    })();

    // ---------------------------------------------------------------------
    // 04 · NUESTRO UNIVERSO (ÁLBUM POR CATEGORÍAS + WHATSAPP + LIGHTBOX)
    // ---------------------------------------------------------------------
    let currentCategory = 'Todas';
    let filteredAlbum = [...CFG.album];
    let albumIdx = 0;
    let albumReady = false;
    let albumTouchX = 0;

    function getFilteredAlbum() {
        return currentCategory === 'Todas'
            ? CFG.album
            : CFG.album.filter(item => item.category === currentCategory);
    }

    function renderAlbumItem(animate = true) {
        filteredAlbum = getFilteredAlbum();
        if (!filteredAlbum.length) return;
        albumIdx = ((albumIdx % filteredAlbum.length) + filteredAlbum.length) % filteredAlbum.length;
        const item = filteredAlbum[albumIdx];

        const frame = document.getElementById('scrapbookFrame');
        if (animate && frame) frame.classList.add('animating');

        setTimeout(() => {
            document.getElementById('scrapbookImg').src = encodeURI(item.src);
            document.getElementById('scrapbookImg').alt = item.desc;
            document.getElementById('scrapbookCat').textContent = item.category;
            document.getElementById('scrapbookDesc').textContent = item.desc;
            document.getElementById('scrapbookQuote').textContent = `«${item.quote}»`;
            document.getElementById('scrapbookCounter').textContent = `${String(albumIdx + 1).padStart(2, '0')} / ${String(filteredAlbum.length).padStart(2, '0')}`;

            if (frame) {
                frame.classList.toggle('flip-right', albumIdx % 2 === 1);
                frame.classList.remove('animating');
            }
            document.querySelectorAll('.film-thumb').forEach((th, i) => {
                th.classList.toggle('active', i === albumIdx);
                if (i === albumIdx) th.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            });
            updateLightboxContent();
        }, animate ? 120 : 0);
    }

    function renderFilmstrip() {
        const strip = document.getElementById('filmstrip');
        if (!strip) return;
        filteredAlbum = getFilteredAlbum();
        strip.innerHTML = filteredAlbum.map((item, i) => `
            <button class="film-thumb ${i === albumIdx ? 'active' : ''}" type="button" onclick="jumpAlbum(${i})" aria-label="Ver recuerdo ${i + 1}">
                <img src="${encodeURI(item.src)}" alt="${item.desc}" loading="lazy" decoding="async">
            </button>
        `).join('');
    }

    function ensureAlbumReady() {
        if (albumReady) return;
        albumReady = true;

        const filtersEl = document.getElementById('albumFilters');
        if (filtersEl) {
            filtersEl.innerHTML = CFG.albumCategories.map(cat => `
                <button class="filter-pill ${cat === currentCategory ? 'active' : ''}" type="button" data-cat="${cat}">${cat}</button>
            `).join('');
            filtersEl.querySelectorAll('.filter-pill').forEach(btn => {
                btn.addEventListener('click', () => {
                    currentCategory = btn.dataset.cat;
                    albumIdx = 0;
                    filtersEl.querySelectorAll('.filter-pill').forEach(b => b.classList.toggle('active', b === btn));
                    renderFilmstrip();
                    renderAlbumItem(true);
                });
            });
        }

        renderFilmstrip();
        renderAlbumItem(false);
    }

    window.stepAlbum = function (dir, fromLightbox = false) {
        if (!filteredAlbum.length) return;
        albumIdx = (albumIdx + dir + filteredAlbum.length) % filteredAlbum.length;
        renderAlbumItem(!fromLightbox);
    };
    window.jumpAlbum = function (idx) { albumIdx = idx; renderAlbumItem(true); };

    const scrapFrame = document.getElementById('scrapbookFrame');
    if (scrapFrame) {
        scrapFrame.addEventListener('touchstart', e => { albumTouchX = e.changedTouches[0].clientX; }, { passive: true });
        scrapFrame.addEventListener('touchend', e => {
            const dx = e.changedTouches[0].clientX - albumTouchX;
            if (Math.abs(dx) > 42) window.stepAlbum(dx < 0 ? 1 : -1);
        }, { passive: true });
    }

    function updateLightboxContent() {
        const lb = document.getElementById('lightbox');
        if (!lb || !lb.classList.contains('open')) return;
        const item = filteredAlbum[albumIdx];
        if (!item) return;
        document.getElementById('lightboxImg').src = encodeURI(item.src);
        document.getElementById('lightboxCaption').textContent = `${item.desc} — «${item.quote}»`;
        document.getElementById('lightboxCounter').textContent = `${albumIdx + 1} / ${filteredAlbum.length}`;
    }
    window.openAlbumLightbox = function () {
        const lb = document.getElementById('lightbox');
        if (!lb) return;
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
        updateLightboxContent();
    };
    window.closeAlbumLightbox = function () {
        const lb = document.getElementById('lightbox');
        if (!lb) return;
        lb.classList.remove('open');
        document.body.style.overflow = '';
    };
    const lbEl = document.getElementById('lightbox');
    if (lbEl) {
        let lbTouch = 0;
        lbEl.addEventListener('click', e => { if (e.target === lbEl) window.closeAlbumLightbox(); });
        lbEl.addEventListener('touchstart', e => { lbTouch = e.changedTouches[0].clientX; }, { passive: true });
        lbEl.addEventListener('touchend', e => {
            const dx = e.changedTouches[0].clientX - lbTouch;
            if (Math.abs(dx) > 45) window.stepAlbum(dx < 0 ? 1 : -1, true);
        }, { passive: true });
    }
    document.addEventListener('keydown', e => {
        if (!lbEl?.classList.contains('open')) return;
        if (e.key === 'Escape') window.closeAlbumLightbox();
        if (e.key === 'ArrowRight') window.stepAlbum(1, true);
        if (e.key === 'ArrowLeft') window.stepAlbum(-1, true);
    });

    // ---------------------------------------------------------------------
    // 05 · TU PEQUEÑO MUNDO (GATITOS, PATINES, DULCES, RECETA, ONE PIECE)
    // ---------------------------------------------------------------------
    function buildCatSvg(color) {
        return `
            <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <path d="M16 26 L14 12 L26 20 C29 19 35 19 38 20 L50 12 L48 26 C52 31 53 38 50 45 C46 52 39 55 32 55 C25 55 18 52 14 45 C11 38 12 31 16 26 Z" fill="${color}" fill-opacity="0.28" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>
                <circle cx="25" cy="35" r="2.2" fill="#FFF8E7"/>
                <circle cx="39" cy="35" r="2.2" fill="#FFF8E7"/>
                <path d="M29 41 Q32 44 35 41" stroke="#FFF8E7" stroke-width="1.6" stroke-linecap="round"/>
                <line x1="12" y1="38" x2="20" y2="39" stroke="${color}" stroke-width="1.2" opacity="0.8"/>
                <line x1="44" y1="39" x2="52" y2="38" stroke="${color}" stroke-width="1.2" opacity="0.8"/>
            </svg>
        `;
    }

    (function initWorld() {
        const catsRow = document.getElementById('catsRow');
        if (catsRow) {
            catsRow.innerHTML = CFG.cats.map((c, i) => `
                <button class="cat-btn" type="button" data-cat-idx="${i}">
                    ${buildCatSvg(c.color)}
                    <span>${c.name.split(' ')[1]}</span>
                </button>
            `).join('');
            catsRow.querySelectorAll('.cat-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = Number(btn.dataset.catIdx);
                    catsRow.querySelectorAll('.cat-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
                    const note = document.getElementById('catNote');
                    note.textContent = CFG.cats[idx].msg;
                    note.classList.remove('pop'); void note.offsetWidth; note.classList.add('pop');
                });
            });
        }

        const sweetsRow = document.getElementById('sweetsRow');
        if (sweetsRow) {
            sweetsRow.innerHTML = CFG.sweets.map((s, i) => `
                <button class="sweet-btn" type="button" data-sweet-idx="${i}">${s.label}</button>
            `).join('');
            sweetsRow.querySelectorAll('.sweet-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = Number(btn.dataset.sweetIdx);
                    sweetsRow.querySelectorAll('.sweet-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
                    const note = document.getElementById('sweetNote');
                    note.textContent = CFG.sweets[idx].msg;
                    note.classList.remove('pop'); void note.offsetWidth; note.classList.add('pop');
                });
            });
        }

        const recipeList = document.getElementById('recipeList');
        if (recipeList) {
            recipeList.innerHTML = CFG.recipe.map(step => `<li>${step}</li>`).join('');
        }
    })();

    let skateMsgIdx = 0;
    window.spinSkates = function () {
        const stage = document.getElementById('skateStage');
        stage.classList.remove('rolling');
        void stage.offsetWidth;
        stage.classList.add('rolling');
        document.getElementById('skateNote').textContent = CFG.skateMessages[skateMsgIdx % CFG.skateMessages.length];
        skateMsgIdx++;
    };

    let opIdx = 0;
    window.triggerOnePieceNote = function () {
        const icon = document.getElementById('compassIcon');
        icon.classList.remove('spin');
        void icon.offsetWidth;
        icon.classList.add('spin');
        const note = CFG.onePieceNotes[opIdx % CFG.onePieceNotes.length];
        document.getElementById('onePieceTitle').textContent = note.title;
        document.getElementById('onePieceBody').textContent = note.body;
        opIdx++;
    };

    // ---------------------------------------------------------------------
    // 06 · UNA CARTA QUE SE ESCRIBE PARA ELLA (SELLO + PROGRESIVA)
    // ---------------------------------------------------------------------
    let letterTimers = [];
    let letterOpened = false;

    (function initLetterContent() {
        document.getElementById('letterHeading').textContent = CFG.letter.title;
        document.getElementById('letterBodyFlow').innerHTML = CFG.letter.paragraphs
            .map(p => `<p class="letter-p">${p}</p>`)
            .join('');
        document.getElementById('letterSign').innerHTML = CFG.letter.signature;

        const songTitle = document.getElementById('birthdaySongTitle');
        if (songTitle) {
            songTitle.textContent = (CFG.birthdaySpecialSong && CFG.birthdaySpecialSong.enabled)
                ? `${CFG.birthdaySpecialSong.title} · ${CFG.birthdaySpecialSong.artist}`
                : 'Arrullo de Estrellas · Zoé';
        }
    })();

    window.unsealBirthdayLetter = function () {
        if (letterOpened) return;
        letterOpened = true;
        document.getElementById('sealedLetterStage').hidden = true;
        document.getElementById('openLetterStage').hidden = false;
        burstSparks(0.5, 42);

        const paras = [...document.querySelectorAll('#letterBodyFlow .letter-p')];
        letterTimers.forEach(t => clearTimeout(t));
        letterTimers = [];

        paras.forEach((p, i) => {
            const t = setTimeout(() => p.classList.add('shown'), i * 850 + 200);
            letterTimers.push(t);
        });
        const endT = setTimeout(() => finishLetterReveal(), paras.length * 850 + 450);
        letterTimers.push(endT);
    };

    function finishLetterReveal() {
        document.querySelectorAll('#letterBodyFlow .letter-p').forEach(p => p.classList.add('shown'));
        document.getElementById('letterSign').hidden = false;
        document.getElementById('letterClosingQuote').hidden = false;
        document.getElementById('showAllLetterBtn').hidden = true;
    }

    window.revealAllLetterNow = function () {
        letterTimers.forEach(t => clearTimeout(t));
        letterTimers = [];
        finishLetterReveal();
    };

    // ---------------------------------------------------------------------
    // 07 · TRES PEQUEÑAS SORPRESAS (3 REGALOS INDIVIDUALES)
    // ---------------------------------------------------------------------
    function buildMiniGiftSvg(accent) {
        return `
            <svg class="mini-gift-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <g class="mini-gift-lid">
                    <path d="M60 36 C46 18 34 32 47 40 C52 43 57 40 60 36 Z" fill="${accent}"/>
                    <path d="M60 36 C74 18 86 32 73 40 C68 43 63 40 60 36 Z" fill="${accent}"/>
                    <circle cx="60" cy="37" r="4.5" fill="#FFF8E7"/>
                    <rect x="20" y="40" width="80" height="17" rx="5" fill="#3B1966" stroke="${accent}" stroke-opacity="0.7" stroke-width="1.3"/>
                    <rect x="53" y="40" width="14" height="17" fill="${accent}"/>
                </g>
                <rect x="26" y="57" width="68" height="48" rx="7" fill="#250D42" stroke="#DC95FF" stroke-opacity="0.4" stroke-width="1.2"/>
                <rect x="53" y="57" width="14" height="48" fill="${accent}"/>
                <rect x="26" y="76" width="68" height="9" fill="${accent}" fill-opacity="0.82"/>
            </svg>
        `;
    }

    (function initSurprises() {
        const trio = document.getElementById('giftsTrio');
        if (!trio) return;
        const accents = ['#F5D08A', '#DC95FF', '#FFBEFB'];
        trio.innerHTML = CFG.surprises.map((s, i) => `
            <div class="gift-slot" id="giftSlot-${i}">
                <span class="gift-slot-num">${s.num}</span>
                <button class="gift-slot-btn" type="button" onclick="openSurprise(${i})" aria-label="Abrir ${s.title}">
                    ${buildMiniGiftSvg(accents[i % accents.length])}
                </button>
                <h3 class="gift-slot-title">${s.title}</h3>
                <p class="gift-slot-hint" id="giftHint-${i}">${s.hint}</p>
                <button class="gift-open-pill" type="button" onclick="openSurprise(${i})">Abrir regalo</button>
                <p class="gift-slot-msg" id="giftMsg-${i}" hidden>${s.body}</p>
            </div>
        `).join('');
    })();

    window.openSurprise = function (idx) {
        const slot = document.getElementById(`giftSlot-${idx}`);
        if (!slot || slot.classList.contains('opened')) return;
        slot.classList.add('opened');
        document.getElementById(`giftHint-${idx}`).hidden = true;
        document.getElementById(`giftMsg-${idx}`).hidden = false;
        burstSparks(0.55, 34);
    };

    // ---------------------------------------------------------------------
    // 08 · GRAN FINAL: CIELO DE LINTERNAS + ESTRELLA FUGAZ + MENSAJE FINAL
    // ---------------------------------------------------------------------
    const lanternCanvas = document.getElementById('lanternCanvas');
    const lCtx = lanternCanvas ? lanternCanvas.getContext('2d') : null;
    const WISH_STORAGE_KEY = 'universo23_user_wishes_v1';

    let lanternRaf = null;
    let lastLanternTs = 0;
    let lanterns = [];
    let skyStars = [];
    let shootingStars = [];

    function getUserWishes() {
        try { return JSON.parse(localStorage.getItem(WISH_STORAGE_KEY) || '[]'); }
        catch { return []; }
    }
    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function renderSavedWishes() {
        const box = document.getElementById('savedWishes');
        if (!box) return;
        box.innerHTML = getUserWishes().map(w => `<span class="saved-wish-chip">Tu deseo: ${escapeHtml(w)}</span>`).join('');
    }

    function spawnLantern(xNorm, yNorm, isPersonal = false) {
        lanterns.push({
            x: xNorm,
            y: yNorm,
            vx: (Math.random() - 0.5) * 0.0005,
            vy: -(Math.random() * 0.0014 + 0.0009),
            w: isPersonal ? 24 : (Math.random() * 7 + 14),
            phase: Math.random() * Math.PI * 2,
            personal: isPersonal
        });
        if (lanterns.length > 22) lanterns.shift();
    }

    function launchShootingStar() {
        shootingStars.push({
            x: 0.08 + Math.random() * 0.35,
            y: 0.08 + Math.random() * 0.25,
            vx: 0.022,
            vy: 0.011,
            life: 1.0
        });
        spawnLantern(0.25 + Math.random() * 0.5, 0.92, true);
    }
    window.launchShootingStar = launchShootingStar;

    function resizeLanternCanvas() {
        if (!lanternCanvas || !lCtx) return;
        const rect = lanternCanvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        lanternCanvas.width = rect.width * dpr;
        lanternCanvas.height = rect.height * dpr;
        lCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawLanterns(now = 0) {
        lanternRaf = null;
        if (currentScene !== 8 || !lanternCanvas || !lCtx) return;

        const minDelta = hasFinePointer ? 20 : 33;
        if (now - lastLanternTs >= minDelta) {
            lastLanternTs = now;
            const w = lanternCanvas.clientWidth;
            const h = lanternCanvas.clientHeight;
            if (w && h) {
                lCtx.clearRect(0, 0, w, h);

                // Estrellas del cielo
                skyStars.forEach(s => {
                    const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(now * 0.002 + s.p));
                    lCtx.fillStyle = `rgba(255, 248, 231, ${a})`;
                    lCtx.beginPath();
                    lCtx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
                    lCtx.fill();
                });

                // Estrellas fugaces doradas
                shootingStars = shootingStars.filter(st => st.life > 0.02);
                shootingStars.forEach(st => {
                    st.x += st.vx;
                    st.y += st.vy;
                    st.life *= 0.945;

                    const sx = st.x * w;
                    const sy = st.y * h;
                    const tx = (st.x - st.vx * 6.5) * w;
                    const ty = (st.y - st.vy * 6.5) * h;

                    const tail = lCtx.createLinearGradient(sx, sy, tx, ty);
                    tail.addColorStop(0, `rgba(255, 248, 231, ${st.life})`);
                    tail.addColorStop(0.35, `rgba(245, 208, 138, ${st.life * 0.7})`);
                    tail.addColorStop(1, 'rgba(220, 149, 255, 0)');
                    lCtx.strokeStyle = tail;
                    lCtx.lineWidth = 2.6;
                    lCtx.lineCap = 'round';
                    lCtx.beginPath();
                    lCtx.moveTo(sx, sy);
                    lCtx.lineTo(tx, ty);
                    lCtx.stroke();

                    lCtx.fillStyle = `rgba(255, 255, 255, ${st.life})`;
                    lCtx.beginPath();
                    lCtx.arc(sx, sy, 3.2, 0, Math.PI * 2);
                    lCtx.fill();
                });

                // Linternas flotantes
                lanterns.forEach(ln => {
                    ln.y += ln.vy;
                    ln.x += ln.vx + Math.sin(now * 0.0012 + ln.phase) * 0.00035;
                    if (ln.y < -0.14) { ln.y = 1.08; ln.x = 0.1 + Math.random() * 0.8; }
                    const px = ln.x * w;
                    const py = ln.y * h;
                    const lw = ln.w;
                    const lh = lw * 1.32;

                    const glow = lCtx.createRadialGradient(px, py, 2, px, py, lw * 2.1);
                    glow.addColorStop(0, ln.personal ? 'rgba(255, 244, 214, 0.72)' : 'rgba(255, 196, 107, 0.5)');
                    glow.addColorStop(0.5, ln.personal ? 'rgba(220, 149, 255, 0.25)' : 'rgba(245, 158, 11, 0.14)');
                    glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
                    lCtx.fillStyle = glow;
                    lCtx.beginPath();
                    lCtx.arc(px, py, lw * 2.1, 0, Math.PI * 2);
                    lCtx.fill();

                    const bodyGrad = lCtx.createLinearGradient(px, py - lh / 2, px, py + lh / 2);
                    bodyGrad.addColorStop(0, ln.personal ? '#FFF8E7' : '#FDE68A');
                    bodyGrad.addColorStop(0.6, ln.personal ? '#E9D5FF' : '#F59E0B');
                    bodyGrad.addColorStop(1, '#FFFBEB');
                    lCtx.fillStyle = bodyGrad;
                    lCtx.beginPath();
                    lCtx.roundRect(px - lw / 2, py - lh / 2, lw, lh, lw * 0.32);
                    lCtx.fill();
                });
            }
        }
        lanternRaf = requestAnimationFrame(drawLanterns);
    }

    function startLanternLoop() { if (!lanternRaf && currentScene === 8) lanternRaf = requestAnimationFrame(drawLanterns); }
    function stopLanternLoop() { if (lanternRaf) { cancelAnimationFrame(lanternRaf); lanternRaf = null; } }

    (function initFinale() {
        skyStars = Array.from({ length: 68 }, () => ({ x: Math.random(), y: Math.random() * 0.85, r: Math.random() * 1.2 + 0.4, p: Math.random() * Math.PI * 2 }));
        for (let i = 0; i < 8; i++) spawnLantern(0.1 + Math.random() * 0.8, 0.15 + Math.random() * 0.78, false);

        document.getElementById('finalMessageBody').innerHTML = CFG.finalMessage.map(p => `<p>${p}</p>`).join('');
        const waBtn = document.getElementById('waFinaleBtn');
        if (waBtn) waBtn.href = `https://wa.me/${CFG.whatsappPhone}?text=${encodeURIComponent(CFG.whatsappFinalMessage)}`;
        renderSavedWishes();

        if (lanternCanvas) {
            window.addEventListener('resize', () => { if (currentScene === 8) resizeLanternCanvas(); });
            lanternCanvas.addEventListener('click', e => {
                const rect = lanternCanvas.getBoundingClientRect();
                spawnLantern((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height, false);
            });
        }
    })();

    window.makeFinalWish = function () {
        launchShootingStar();
        setTimeout(launchShootingStar, 450);
        burstSparks(0.45, 70);
        document.getElementById('wishTriggerWrap').hidden = true;
        const card = document.getElementById('finalMessageCard');
        card.hidden = false;
        setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 260);
        showToast('Tu deseo ya cruzó el cielo en una estrella fugaz.');
    };

    window.releasePersonalWish = function (e) {
        e.preventDefault();
        const input = document.getElementById('userWishInput');
        const val = (input?.value || '').trim();
        if (!val) { showToast('Escribe tu deseo para soltar tu linterna.'); return; }
        const list = getUserWishes();
        list.unshift(val);
        try { localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(list.slice(0, 6))); } catch {}
        input.value = '';
        spawnLantern(0.5, 0.9, true);
        launchShootingStar();
        renderSavedWishes();
        showToast('Tu linterna ya va subiendo al cielo.');
    };

    window.restartUniverse = function () {
        candlesOut = false;
        holdPct = 0;
        cakeStage?.classList.remove('extinguished', 'blowing');
        document.body.classList.remove('candles-out');
        if (candleControls) candleControls.hidden = false;
        if (candleWishReveal) candleWishReveal.hidden = true;
        if (holdFill) holdFill.style.width = '0%';
        if (holdLabel) holdLabel.textContent = 'Mantén presionado o toca las velas';

        document.getElementById('wishTriggerWrap').hidden = false;
        document.getElementById('finalMessageCard').hidden = true;

        universeUnlocked = false;
        document.body.classList.add('intro-locked');
        document.getElementById('storyHeader')?.setAttribute('aria-hidden', 'true');
        goToScene(1);
    };
})();
