/* =========================================================================
   MOTOR INTERACTIVO DE LOS 5 ACTOS · FELIZ CUMPLEAÑOS, CORAZÓN (23 AÑOS)
   ========================================================================= */
(function () {
    'use strict';

    const CFG = window.BIRTHDAY_CONFIG;
    const hasFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    // ---------------------------------------------------------------------
    // UTILIDADES: Toast y Confeti dorado/lila
    // ---------------------------------------------------------------------
    function showToast(msg) {
        const el = document.createElement('div');
        el.className = 'toast-msg';
        el.textContent = msg;
        document.body.appendChild(el);
        requestAnimationFrame(() => el.classList.add('show'));
        setTimeout(() => {
            el.classList.remove('show');
            setTimeout(() => el.remove(), 380);
        }, 3200);
    }

    function triggerGoldConfetti(originY = 0.72, count = 52) {
        const colors = ['#F5D08A', '#FFF8E7', '#DC95FF', '#FFBEFB', '#FFBE6B'];
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const p = document.createElement('div');
                p.className = 'confetti-spark';
                const size = Math.random() * 7 + 3.5;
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

                const dx = (Math.random() - 0.5) * window.innerWidth * 0.95;
                const dy = -Math.random() * window.innerHeight * 0.75 - 60;
                const rot = Math.random() * 420;
                p.animate([
                    { transform: 'translate(0,0) rotate(0deg) scale(0)', opacity: 1 },
                    { transform: `translate(${dx * 0.5}px, ${dy * 0.55}px) rotate(${rot}deg) scale(1)`, opacity: 1, offset: 0.45 },
                    { transform: `translate(${dx}px, ${dy + 120}px) rotate(${rot * 1.8}deg) scale(0)`, opacity: 0 }
                ], {
                    duration: Math.random() * 1400 + 1300,
                    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    fill: 'forwards'
                });
                setTimeout(() => p.remove(), 2900);
            }, i * 18);
        }
    }
    window.triggerGoldConfetti = () => triggerGoldConfetti(0.75, 55);

    // ---------------------------------------------------------------------
    // POLVO DE ESTRELLAS AMBIENTAL (ligero para iPhone)
    // ---------------------------------------------------------------------
    (function initStardust() {
        const layer = document.getElementById('stardustLayer');
        if (!layer) return;
        const count = window.innerWidth < 768 ? 12 : 24;
        for (let i = 0; i < count; i++) {
            const m = document.createElement('span');
            m.className = 'mote';
            const size = Math.random() * 4.5 + 2.5;
            const isGold = Math.random() > 0.42;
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

    // Cursor luminoso SOLO en PC con ratón (0 consumo en iPhone)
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
        const sel = 'a, button, input, [role="button"], .seal-card, canvas';
        document.addEventListener('mouseover', e => { if (e.target.closest(sel)) dot?.classList.add('hover'); });
        document.addEventListener('mouseout', e => { if (e.target.closest(sel)) dot?.classList.remove('hover'); });
    }

    // ---------------------------------------------------------------------
    // MOTOR DE NAVEGACIÓN ENTRE LOS 5 ACTOS
    // ---------------------------------------------------------------------
    let currentAct = 1;
    const visitedActs = new Set([1]);

    function goToAct(actNum) {
        const n = Math.max(1, Math.min(5, Number(actNum)));
        currentAct = n;
        visitedActs.add(n);
        document.body.dataset.act = String(n);

        document.querySelectorAll('.act-scene').forEach(sec => {
            sec.classList.toggle('active', Number(sec.dataset.actScene) === n);
        });
        document.querySelectorAll('.act-step').forEach(btn => {
            const idx = Number(btn.dataset.goAct);
            btn.classList.toggle('active', idx === n);
            btn.classList.toggle('visited', visitedActs.has(idx) && idx !== n);
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (n === 3) {
            setTimeout(() => {
                resizeLanternCanvas();
                startLanternLoop();
            }, 50);
        } else {
            stopLanternLoop();
        }
        if (n === 4) {
            ensureAlbumRendered();
        }
    }
    window.goToAct = goToAct;

    document.querySelectorAll('.act-step').forEach(btn => {
        btn.addEventListener('click', () => goToAct(btn.dataset.goAct));
    });

    // ---------------------------------------------------------------------
    // SISTEMA DE MÚSICA CON FADE SUAVE + PLAYLIST DESPLEGABLE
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

    function fadeVolumeTo(targetVol, durationMs = 700) {
        if (fadeTimer) clearInterval(fadeTimer);
        const startVol = playerAudio.volume;
        const steps = 16;
        let step = 0;
        fadeTimer = setInterval(() => {
            step++;
            const ratio = Math.min(1, step / steps);
            playerAudio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * ratio));
            if (step >= steps) {
                clearInterval(fadeTimer);
                fadeTimer = null;
            }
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
        if (barTrackSub) {
            barTrackSub.textContent = isPlaying ? t.artist : (userPaused ? 'En pausa' : 'Toca para escuchar');
        }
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
        if (playerAudio.paused) {
            userPaused = false;
            await playTrack(trackIdx, true);
        } else {
            userPaused = true;
            playerAudio.pause();
            updateMusicUI();
        }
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

    playerAudio.addEventListener('ended', () => {
        if (!userPaused) playTrack(trackIdx + 1, true);
    });
    playerAudio.addEventListener('timeupdate', () => {
        if (!barProgressFill) return;
        const pct = playerAudio.duration ? (playerAudio.currentTime / playerAudio.duration) * 100 : 0;
        barProgressFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    });
    playerAudio.addEventListener('play', updateMusicUI);
    playerAudio.addEventListener('pause', updateMusicUI);
    renderPlaylist();

    // Botón de canción especial de cumpleaños en Acto V
    window.playBirthdaySpecial = async function () {
        const specialIdx = PLAYLIST.findIndex(t => t.id === 'cumpleanos');
        const loveIdx = PLAYLIST.findIndex(t => t.id === 'love');
        const target = specialIdx >= 0 ? specialIdx : (loveIdx >= 0 ? loveIdx : 0);
        await playTrack(target, true);
        showToast(`Sonando: ${PLAYLIST[target].title}`);
    };

    // ---------------------------------------------------------------------
    // ACTO I · VELAS INTERACTIVAS (MANTENER PRESIONADO + MICRÓFONO)
    // ---------------------------------------------------------------------
    const cakeStage = document.getElementById('cakeStage');
    const holdBtn = document.getElementById('holdBlowBtn');
    const holdFill = document.getElementById('holdFill');
    const holdLabel = document.getElementById('holdLabel');
    const micBtn = document.getElementById('micBlowBtn');
    const micBtnLabel = document.getElementById('micBtnLabel');
    const micStatus = document.getElementById('micStatus');
    const candleControls = document.getElementById('candleControls');
    const wishGranted = document.getElementById('wishGranted');
    const candlePrompt = document.getElementById('candlePrompt');

    let candlesExtinguished = false;
    let holdProgress = 0;
    let holdInterval = null;
    let micStream = null;
    let micRaf = null;

    function extinguishCandles() {
        if (candlesExtinguished) return;
        candlesExtinguished = true;
        stopHold();
        stopMic();

        cakeStage.classList.remove('blowing');
        cakeStage.classList.add('extinguished');
        document.body.classList.add('candles-out');

        candleControls.hidden = true;
        wishGranted.hidden = false;
        candlePrompt.textContent = 'Felices 23 años, mi niña hermosa. Ojalá cada deseo que pediste se haga realidad.';

        triggerGoldConfetti(0.45, 65);
        if (playerAudio.paused) playTrack(0, true);
    }

    function stopHold() {
        if (holdInterval) { clearInterval(holdInterval); holdInterval = null; }
        holdBtn?.classList.remove('pressing');
        cakeStage?.classList.remove('blowing');
        if (!candlesExtinguished) {
            holdProgress = 0;
            if (holdFill) holdFill.style.width = '0%';
            if (holdLabel) holdLabel.textContent = 'Mantén presionado para soplar';
        }
    }

    function startHold(e) {
        if (candlesExtinguished) return;
        e.preventDefault();
        holdBtn.classList.add('pressing');
        cakeStage.classList.add('blowing');
        holdLabel.textContent = 'Soplando las velas...';
        if (holdInterval) clearInterval(holdInterval);
        holdInterval = setInterval(() => {
            holdProgress = Math.min(100, holdProgress + 4.5);
            holdFill.style.width = `${holdProgress}%`;
            if (holdProgress >= 100) extinguishCandles();
        }, 45);
    }

    if (holdBtn) {
        holdBtn.addEventListener('pointerdown', startHold);
        holdBtn.addEventListener('pointerup', stopHold);
        holdBtn.addEventListener('pointerleave', stopHold);
        holdBtn.addEventListener('pointercancel', stopHold);
    }

    function stopMic() {
        if (micRaf) { cancelAnimationFrame(micRaf); micRaf = null; }
        if (micStream) {
            micStream.getTracks().forEach(t => t.stop());
            micStream = null;
        }
    }

    if (micBtn) {
        micBtn.addEventListener('click', async () => {
            if (candlesExtinguished) return;
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                micStatus.textContent = 'Tu navegador no permite micrófono aquí; mantén presionado el botón de arriba.';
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
                    if (candlesExtinguished) { ctx.close().catch(() => {}); return; }
                    analyser.getByteFrequencyData(data);
                    let sum = 0;
                    for (let i = 0; i < 64; i++) sum += data[i];
                    const avg = sum / 64;
                    if (avg > 44) {
                        blowFrames += 2;
                        cakeStage.classList.add('blowing');
                        holdProgress = Math.min(100, blowFrames * 4.5);
                        if (holdFill) holdFill.style.width = `${holdProgress}%`;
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
                micStatus.textContent = 'Sin permiso de micrófono: mantén presionado el botón de arriba para apagarlas.';
            }
        });
    }

    // ---------------------------------------------------------------------
    // ACTO II · RELOJ DE 23 AÑOS + 3 SELLOS DORADOS
    // ---------------------------------------------------------------------
    (function initAct2() {
        const birthMs = new Date(CFG.birthDateISO).getTime();
        const celebMs = new Date(CFG.celebrationDateISO).getTime();
        const elY = document.getElementById('clkYears');
        const elD = document.getElementById('clkDays');
        const elH = document.getElementById('clkHours');
        const elM = document.getElementById('clkMins');
        const elS = document.getElementById('clkSecs');
        const foot = document.getElementById('clockFootnote');

        function updateClock() {
            const now = Date.now();
            const diffSec = Math.max(0, Math.floor((now - birthMs) / 1000));
            const totalDays = Math.floor(diffSec / 86400);
            const hours = Math.floor((diffSec % 86400) / 3600);
            const mins = Math.floor((diffSec % 3600) / 60);
            const secs = diffSec % 60;

            if (elY) elY.textContent = String(CFG.age);
            if (elD) elD.textContent = totalDays.toLocaleString('es-MX');
            if (elH) elH.textContent = String(hours).padStart(2, '0');
            if (elM) elM.textContent = String(mins).padStart(2, '0');
            if (elS) elS.textContent = String(secs).padStart(2, '0');

            if (foot) {
                if (now < celebMs) {
                    const rem = Math.floor((celebMs - now) / 1000);
                    const rh = Math.floor(rem / 3600);
                    const rm = Math.floor((rem % 3600) / 60);
                    foot.textContent = `A solo ${rh} h ${rm} min de celebrar oficialmente tus 23 · 9 de diciembre de 2026`;
                } else {
                    foot.textContent = 'Hoy celebramos tus 23 años · 9 de diciembre de 2026';
                }
            }
        }
        updateClock();
        setInterval(updateClock, 1000);

        const grid = document.getElementById('sealsGrid');
        if (grid) {
            grid.innerHTML = CFG.seals.map((s, i) => `
                <button class="seal-card ${i === 0 ? 'opened' : ''}" type="button" data-seal="${i}">
                    <span class="seal-num">${s.num}</span>
                    <span class="seal-title">${s.title}</span>
                    <span class="seal-body">${i === 0 ? s.body : 'Toca para revelar'}</span>
                </button>
            `).join('');
            grid.querySelectorAll('.seal-card').forEach(card => {
                card.addEventListener('click', () => {
                    const idx = Number(card.dataset.seal);
                    if (!card.classList.contains('opened')) {
                        card.classList.add('opened');
                        card.querySelector('.seal-body').textContent = CFG.seals[idx].body;
                    }
                });
            });
        }
    })();

    // ---------------------------------------------------------------------
    // ACTO III · CIELO DE LINTERNAS FLOTANTES (CANVAS + DESEOS PROPIOS)
    // ---------------------------------------------------------------------
    const lanternCanvas = document.getElementById('lanternCanvas');
    const lCtx = lanternCanvas ? lanternCanvas.getContext('2d') : null;
    const WISH_STORAGE_KEY = 'cumple23_user_wishes_v1';

    let lanternRaf = null;
    let lastLanternTs = 0;
    let lanterns = [];
    let skyStars = [];
    let activeWishIdx = 0;
    const seenWishes = new Set([0]);

    function getUserWishes() {
        try { return JSON.parse(localStorage.getItem(WISH_STORAGE_KEY) || '[]'); }
        catch { return []; }
    }
    function renderSavedWishes() {
        const box = document.getElementById('savedWishes');
        if (!box) return;
        const list = getUserWishes();
        box.innerHTML = list.map(w => `<span class="saved-wish-chip">Tu deseo: ${escapeHtml(w)}</span>`).join('');
    }
    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function showWish(idx, fromTap = false) {
        const total = CFG.wishes.length;
        activeWishIdx = ((idx % total) + total) % total;
        seenWishes.add(activeWishIdx);
        const w = CFG.wishes[activeWishIdx];
        document.getElementById('wishCardTag').textContent = w.tag;
        document.getElementById('wishCardTitle').textContent = w.title;
        document.getElementById('wishCardText').textContent = w.text;
        document.getElementById('lanternCount').textContent = `${seenWishes.size} / ${total} deseos`;

        if (fromTap) {
            const card = document.getElementById('wishCard');
            card.classList.remove('pop');
            void card.offsetWidth;
            card.classList.add('pop');
        }
    }

    function spawnLantern(xNorm, yNorm, isPersonal = false) {
        lanterns.push({
            x: xNorm,
            y: yNorm,
            vx: (Math.random() - 0.5) * 0.0005,
            vy: -(Math.random() * 0.0014 + 0.0009),
            w: isPersonal ? 24 : (Math.random() * 7 + 15),
            phase: Math.random() * Math.PI * 2,
            personal: isPersonal
        });
        if (lanterns.length > 22) lanterns.shift();
    }

    function initLanternSky() {
        skyStars = Array.from({ length: 58 }, () => ({
            x: Math.random(),
            y: Math.random() * 0.85,
            r: Math.random() * 1.2 + 0.4,
            p: Math.random() * Math.PI * 2
        }));
        lanterns = [];
        for (let i = 0; i < 10; i++) {
            spawnLantern(0.1 + Math.random() * 0.8, 0.15 + Math.random() * 0.78, false);
        }
        showWish(0, false);
        renderSavedWishes();
    }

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
        if (currentAct !== 3 || !lanternCanvas || !lCtx) return;

        const minDelta = hasFinePointer ? 20 : 33;
        if (now - lastLanternTs >= minDelta) {
            lastLanternTs = now;
            const w = lanternCanvas.clientWidth;
            const h = lanternCanvas.clientHeight;
            if (w && h) {
                lCtx.clearRect(0, 0, w, h);

                // Estrellas suaves
                skyStars.forEach(s => {
                    const a = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(now * 0.002 + s.p));
                    lCtx.fillStyle = `rgba(255, 248, 231, ${a})`;
                    lCtx.beginPath();
                    lCtx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
                    lCtx.fill();
                });

                // Linternas flotantes
                lanterns.forEach(ln => {
                    ln.y += ln.vy;
                    ln.x += ln.vx + Math.sin(now * 0.0012 + ln.phase) * 0.00035;
                    if (ln.y < -0.14) {
                        ln.y = 1.08;
                        ln.x = 0.1 + Math.random() * 0.8;
                    }
                    const px = ln.x * w;
                    const py = ln.y * h;
                    const lw = ln.w;
                    const lh = lw * 1.32;

                    // Halo cálido
                    const glow = lCtx.createRadialGradient(px, py, 2, px, py, lw * 2.2);
                    glow.addColorStop(0, ln.personal ? 'rgba(255, 244, 214, 0.72)' : 'rgba(255, 196, 107, 0.52)');
                    glow.addColorStop(0.5, ln.personal ? 'rgba(220, 149, 255, 0.26)' : 'rgba(245, 158, 11, 0.16)');
                    glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
                    lCtx.fillStyle = glow;
                    lCtx.beginPath();
                    lCtx.arc(px, py, lw * 2.2, 0, Math.PI * 2);
                    lCtx.fill();

                    // Cuerpo de la linterna
                    const bodyGrad = lCtx.createLinearGradient(px, py - lh / 2, px, py + lh / 2);
                    bodyGrad.addColorStop(0, ln.personal ? '#FFF8E7' : '#FDE68A');
                    bodyGrad.addColorStop(0.6, ln.personal ? '#E9D5FF' : '#F59E0B');
                    bodyGrad.addColorStop(1, '#FFFBEB');
                    lCtx.fillStyle = bodyGrad;
                    lCtx.beginPath();
                    lCtx.roundRect(px - lw / 2, py - lh / 2, lw, lh, lw * 0.32);
                    lCtx.fill();

                    // Flama interior en la base
                    lCtx.fillStyle = '#FFFFFF';
                    lCtx.beginPath();
                    lCtx.arc(px, py + lh * 0.34, lw * 0.14, 0, Math.PI * 2);
                    lCtx.fill();
                });
            }
        }
        lanternRaf = requestAnimationFrame(drawLanterns);
    }

    function startLanternLoop() {
        if (!lanternRaf && currentAct === 3) lanternRaf = requestAnimationFrame(drawLanterns);
    }
    function stopLanternLoop() {
        if (lanternRaf) { cancelAnimationFrame(lanternRaf); lanternRaf = null; }
    }

    if (lanternCanvas) {
        initLanternSky();
        window.addEventListener('resize', () => { if (currentAct === 3) resizeLanternCanvas(); });
        lanternCanvas.addEventListener('click', e => {
            const rect = lanternCanvas.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width;
            const ny = (e.clientY - rect.top) / rect.height;
            spawnLantern(nx, ny, false);
            showWish(activeWishIdx + 1, true);
        });
    }

    window.releasePersonalWish = function (e) {
        e.preventDefault();
        const input = document.getElementById('userWishInput');
        const val = (input?.value || '').trim();
        if (!val) {
            showToast('Escribe tu deseo antes de soltarlo al cielo.');
            return;
        }
        const list = getUserWishes();
        list.unshift(val);
        try { localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(list.slice(0, 6))); } catch {}
        input.value = '';
        spawnLantern(0.5, 0.88, true);
        renderSavedWishes();
        triggerGoldConfetti(0.5, 28);
        showToast('Tu deseo subió en una linterna luminosa.');
    };

    // ---------------------------------------------------------------------
    // ACTO IV · ÁLBUM SCRAPBOOK + FILMSTRIP + LIGHTBOX
    // ---------------------------------------------------------------------
    let albumIdx = 0;
    let albumReady = false;
    let albumTouchX = 0;

    function renderAlbumItem(animate = true) {
        const list = CFG.album;
        const item = list[albumIdx];
        if (!item) return;
        const frame = document.getElementById('scrapbookFrame');
        const img = document.getElementById('scrapbookImg');
        const tag = document.getElementById('scrapbookTag');
        const cap = document.getElementById('scrapbookCaption');
        const cnt = document.getElementById('scrapbookCounter');

        if (animate && frame) frame.classList.add('animating');
        setTimeout(() => {
            if (img) { img.src = encodeURI(item.src); img.alt = item.caption; }
            if (tag) tag.textContent = item.tag;
            if (cap) cap.textContent = item.caption;
            if (cnt) cnt.textContent = `${String(albumIdx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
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

    function ensureAlbumRendered() {
        if (albumReady) return;
        albumReady = true;
        const strip = document.getElementById('filmstrip');
        if (strip) {
            strip.innerHTML = CFG.album.map((item, i) => `
                <button class="film-thumb ${i === 0 ? 'active' : ''}" type="button" onclick="jumpAlbum(${i})" aria-label="Ver recuerdo ${i + 1}">
                    <img src="${encodeURI(item.src)}" alt="${item.tag}" loading="lazy" decoding="async">
                </button>
            `).join('');
        }
        renderAlbumItem(false);
    }

    window.stepAlbum = function (dir, fromLightbox = false) {
        const total = CFG.album.length;
        albumIdx = (albumIdx + dir + total) % total;
        renderAlbumItem(!fromLightbox);
    };
    window.jumpAlbum = function (idx) {
        albumIdx = idx;
        renderAlbumItem(true);
    };

    // Swipe horizontal sobre el marco del álbum
    const scrapFrame = document.getElementById('scrapbookFrame');
    if (scrapFrame) {
        scrapFrame.addEventListener('touchstart', e => { albumTouchX = e.changedTouches[0].clientX; }, { passive: true });
        scrapFrame.addEventListener('touchend', e => {
            const dx = e.changedTouches[0].clientX - albumTouchX;
            if (Math.abs(dx) > 42) window.stepAlbum(dx < 0 ? 1 : -1);
        }, { passive: true });
    }

    // Lightbox pantalla completa
    function updateLightboxContent() {
        const lb = document.getElementById('lightbox');
        if (!lb || !lb.classList.contains('open')) return;
        const item = CFG.album[albumIdx];
        document.getElementById('lightboxImg').src = encodeURI(item.src);
        document.getElementById('lightboxCaption').textContent = item.caption;
        document.getElementById('lightboxCounter').textContent = `${albumIdx + 1} / ${CFG.album.length}`;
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
    // ACTO V · CAJA DE REGALO INTERACTIVA + CARTA + CIERRE
    // ---------------------------------------------------------------------
    let giftTaps = 0;
    const giftWhispers = [
        'Desatando el listón dorado...',
        'Un toque más, mi niña hermosa...',
        'Para ti, con todo mi amor.'
    ];

    (function initAct5() {
        const box = document.getElementById('birthdayLetter');
        if (box) {
            box.innerHTML = `
                <h3>${CFG.letter.title}</h3>
                ${CFG.letter.paragraphs.map(p => `<p>${p}</p>`).join('')}
                <div class="letter-sign">${CFG.letter.signature}</div>
            `;
        }
        const waBtn = document.getElementById('waFinaleBtn');
        if (waBtn) {
            waBtn.href = `https://wa.me/${CFG.whatsappPhone}?text=${encodeURIComponent(CFG.whatsappFinalMessage)}`;
        }
        const songTitle = document.getElementById('birthdaySongTitle');
        if (songTitle) {
            songTitle.textContent = (CFG.birthdaySpecialSong && CFG.birthdaySpecialSong.enabled)
                ? `${CFG.birthdaySpecialSong.title} · ${CFG.birthdaySpecialSong.artist}`
                : 'Nuestra canción · Especial para tus 23';
        }
    })();

    window.tapGiftBox = function () {
        if (giftTaps >= 3) return;
        giftTaps++;
        const btn = document.getElementById('giftBoxBtn');
        const whisper = document.getElementById('giftWhisper');
        const dots = document.querySelectorAll('#giftDots span');

        btn.dataset.taps = String(giftTaps);
        btn.classList.remove('shake');
        void btn.offsetWidth;
        btn.classList.add('shake');

        if (dots[giftTaps - 1]) dots[giftTaps - 1].classList.add('lit');
        if (whisper) whisper.textContent = giftWhispers[giftTaps - 1];

        if (giftTaps >= 3) {
            triggerGoldConfetti(0.55, 70);
            setTimeout(() => {
                document.getElementById('giftStage').hidden = true;
                document.getElementById('letterReveal').hidden = false;
                document.getElementById('finaleHeading').textContent = 'Para ti, en tus 23 años';
            }, 480);
        }
    };

    window.restartStory = function () {
        candlesExtinguished = false;
        holdProgress = 0;
        cakeStage.classList.remove('extinguished', 'blowing');
        document.body.classList.remove('candles-out');
        candleControls.hidden = false;
        wishGranted.hidden = true;
        if (holdFill) holdFill.style.width = '0%';
        if (holdLabel) holdLabel.textContent = 'Mantén presionado para soplar';
        candlePrompt.textContent = 'Cierra los ojos un instante, mi niña hermosa. Pide un deseo para tus 23 años y apaga las velas para comenzar tu noche.';

        giftTaps = 0;
        const btn = document.getElementById('giftBoxBtn');
        if (btn) btn.dataset.taps = '0';
        document.querySelectorAll('#giftDots span').forEach(d => d.classList.remove('lit'));
        document.getElementById('giftStage').hidden = false;
        document.getElementById('letterReveal').hidden = true;
        document.getElementById('finaleHeading').textContent = 'Un último regalo para ti';
        document.getElementById('giftWhisper').textContent = 'Toca la caja tres veces para desatar el listón y abrir tu carta de cumpleaños.';

        goToAct(1);
    };
})();
