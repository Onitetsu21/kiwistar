document.addEventListener('DOMContentLoaded', function() {
            const translations = {
                fr: {
                    "nav.accueil": "Accueil",
                    "nav.bio": "Bio",
                    "nav.musique": "Musique",
                    "nav.videos": "Vidéos",
                    "nav.booking": "Booking",
                    "nav.contact": "Contact/Presse",
                    "home.subtitle": "Électro Swing / Bass Music / Global Beats",
                    "bio.title": "Biographie",
                    "bio.p1": "Reconnu dans le milieu électro swing partout dans le monde, Kiwistar est devenu un des actes majeurs du genre, allant jusqu'à remporter l'Électro swing award du meilleur Dj electro swing du monde en 2011. En tant que Compositeur, il a produit la track Swing As Fuck, devenu une référence en Electro Swing et playlistée par de nombreux Dj's partout dans le monde.",
                    "bio.p2": "Ces tracks en solo ou en coproduction avec de nombreux Artistes comme Flechette ou Red Oak, et ses remixs de Caro Emerald ou Bart & Baker lui ont permis d'acquerir une notoriété Internationale, lui permettant de poser ses platines sur 4 continents.",
                    "bio.p3": "A travers l'Europe, l'Amérique l'Asie et l'Afrique dans divers clubs et festivals comme Boomtown la Fête de l'Humanité le Sulafest ou le Beats for Love aux cotés d'artistes comme Fat Boy Slim, Parov Stelar ou Caravan Palace, Kiwistar dégage une énergie hors du commun sur Scène, faisant de chacun de ses concerts une experience unique et mémorable.",
                    "music.title": "Musique",
                    "music.intro": "Découvrez une sélection de mixes, productions originales et collaborations. Des vibes swing aux bangers bass music, voici mon univers sonore.",
                    "music.soundcloud": "Mixes (SoundCloud)",
                    "music.spotify": "Productions (Spotify)",
                    "videos.title": "Vidéos",
                    "videos.intro": "Clips, live reports et aftermovies pour capturer l'énergie sur scène.",
                    "videos.clip1_title": "Clip Officiel: Swing as Fuck",
                    "videos.clip2_title": "Live & Aftermovies",
                    "booking.title": "Booking / Prestations",
                    "booking.intro": "Mon univers musical se décline en plusieurs facettes, adaptées à différents types d'événements.",
                    "booking.s1_title": "FESTIVALS & CLUBS",
                    "booking.s1_text": "Ici, on parle d'énergie, de D&B Swing, de mon son \"punchy\" capable de faire danser des milliers de personnes. L'expérience des grosses scènes pour un maximum d'impact.",
                    "booking.s2_title": "ÉVÉNEMENTIEL THÉMATIQUE",
                    "booking.s2_text": "Ma facette \"classe\". Idéal pour les soirées \"Années 20\", les bars à cocktails, les salons et les événements d'entreprise qui cherchent une touche \"Gatsby\" unique.",
                    "booking.s3_title": "PROJETS SUR MESURE",
                    "booking.s3_text": "Vous organisez un mariage 100% electro-swing ? Un événement privé au thème 'Peaky Blinders' ? J'étudie toutes les propositions créatives qui sortent de l'ordinaire. Parlons-en !",
                    "contact.title": "Contact & Presse (EPK)",
                    "contact.intro": "Pour toute demande de booking, presse, ou pour télécharger le kit média complet.",
                    "contact.download_btn": "Télécharger le Press Kit (.pdf)",
                    "contact.photos_title": "Photos de Presse HD",
                    "contact.flyers_title": "Archives (Affiches & Flyers)",
                    "contact.form_title": "Formulaire de contact",
                    "contact.form_name": "Votre Nom",
                    "contact.form_email": "Votre Email",
                    "contact.form_event": "Type d'événement",
                    "contact.form_event_placeholder": "Festival, Club, Événementiel, Projet sur mesure...",
                    "contact.form_message": "Message",
                    "contact.form_submit": "Envoyer la demande",
                    "contact.form_alt": "Pour toute autre demande :"
                },
                en: {
                    "nav.accueil": "Home",
                    "nav.bio": "Bio",
                    "nav.musique": "Music",
                    "nav.videos": "Videos",
                    "nav.booking": "Booking",
                    "nav.contact": "Contact/Press",
                    "home.subtitle": "Electro Swing / Bass Music / Global Beats",
                    "bio.title": "Biography",
                    "bio.p1": "Recognized in the electro swing scene worldwide, Kiwistar has become one of the major acts in the genre, winning the Electro Swing Award for Best Electro Swing DJ in the world in 2011. As a composer, he produced the track 'Swing As Fuck', which became a benchmark in Electro Swing and is playlisted by many DJs around the world.",
                    "bio.p2": "His solo tracks or co-productions with numerous artists like Flechette or Red Oak, and his remixes of Caro Emerald or Bart & Baker have earned him international recognition, allowing him to perform on 4 continents.",
                    "bio.p3": "Across Europe, America, Asia, and Africa in various clubs and festivals like Boomtown, Fête de l'Humanité, Sulafest, or Beats for Love alongside artists like Fat Boy Slim, Parov Stelar, or Caravan Palace, Kiwistar unleashes extraordinary energy on stage, making each of his concerts a unique and memorable experience.",
                    "music.title": "Music",
                    "music.intro": "Discover a selection of mixes, original productions, and collaborations. From swing vibes to bass music bangers, here is my sonic universe.",
                    "music.soundcloud": "Mixes (SoundCloud)",
                    "music.spotify": "Productions (Spotify)",
                    "videos.title": "Videos",
                    "videos.intro": "Music videos, live reports, and aftermovies to capture the on-stage energy.",
                    "videos.clip1_title": "Official Clip: Swing as Fuck",
                    "videos.clip2_title": "Live & Aftermovies",
                    "booking.title": "Booking / Services",
                    "booking.intro": "My musical universe has several facets, suitable for different types of events.",
                    "booking.s1_title": "FESTIVALS & CLUBS",
                    "booking.s1_text": "Here, we're talking energy, D&B Swing, and my 'punchy' sound capable of making thousands dance. Big stage experience for maximum impact.",
                    "booking.s2_title": "THEMED EVENTS (Vintage & Chic)",
                    "booking.s2_text": "My 'classy' side. Perfect for 'Roaring 20s' parties, cocktail bars, lounges, and corporate events looking for a unique 'Gatsby' touch.",
                    "booking.s3_title": "CUSTOM PROJECTS",
                    "booking.s3_text": "Planning a 100% electro-swing wedding? A private event with a 'Peaky Blinders' theme? I consider all creative proposals that are out of the ordinary. Let's talk!",
                    "contact.title": "Contact & Press (EPK)",
                    "contact.intro": "For all booking inquiries, press, or to download the complete media kit.",
                    "contact.download_btn": "Download Press Kit (.pdf)",
                    "contact.photos_title": "HD Press Photos",
                    "contact.flyers_title": "Archives (Posters & Flyers)",
                    "contact.form_title": "Contact Form",
                    "contact.form_name": "Your Name",
                    "contact.form_email": "Your Email",
                    "contact.form_event": "Type of Event",
                    "contact.form_event_placeholder": "Festival, Club, Themed Event, Custom Project...",
                    "contact.form_message": "Message",
                    "contact.form_submit": "Send Request",
                    "contact.form_alt": "For all other inquiries:"
                }
            };

            let currentLanguage = localStorage.getItem('djPressKitLang') || 'fr';

            const langToggles = [
                document.getElementById('lang-fr'),
                document.getElementById('lang-en'),
                document.getElementById('lang-fr-mob'),
                document.getElementById('lang-en-mob')
            ];

            function setLanguage(lang) {
                if (!translations[lang]) return;
                currentLanguage = lang;
                localStorage.setItem('djPressKitLang', lang);

                document.documentElement.lang = lang;

                const elements = document.querySelectorAll('[data-lang-key]');
                elements.forEach(el => {
                    const key = el.dataset.langKey;
                    const translation = translations[lang][key];
                    if (translation) {
                        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                            if (el.placeholder) {
                                el.placeholder = translation;
                            }
                        } else {
                            el.innerHTML = translation;
                        }
                    }
                });

                updateLangToggles();
            }

            function updateLangToggles() {
                langToggles.forEach(toggle => {
                    if (toggle) {
                        if (toggle.id.includes(currentLanguage)) {
                            toggle.classList.add('active-lang');
                        } else {
                            toggle.classList.remove('active-lang');
                        }
                    }
                });
            }

            langToggles.forEach(toggle => {
                if (toggle) {
                    toggle.addEventListener('click', () => {
                        setLanguage(toggle.id.includes('fr') ? 'fr' : 'en');
                    });
                }
            });

            const navLinks = document.querySelectorAll('.nav-link');
            const contentSections = document.querySelectorAll('.content-section');
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');

            function navigateToSection(targetId) {
                contentSections.forEach(section => {
                    section.classList.add('hidden');
                });
                
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.classList.remove('hidden');
                }

                navLinks.forEach(link => {
                    link.classList.remove('active-nav-link');
                    if (link.dataset.target === targetId) {
                        link.classList.add('active-nav-link');
                    }
                });

                if (window.location.hash !== '#' + targetId) {
                    window.history.pushState(null, null, '#' + targetId);
                }
                
                window.scrollTo(0, 0);
                mobileMenu.classList.add('hidden');
            }

            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.dataset.target;
                    navigateToSection(targetId);
                });
            });

            mobileMenuButton.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
            });

            function handleInitialLoad() {
                const hash = window.location.hash.substring(1);
                const validSections = ['accueil', 'bio', 'musique', 'videos', 'booking', 'contact'];
                
                if (validSections.includes(hash)) {
                    navigateToSection(hash);
                } else {
                    navigateToSection('accueil');
                }
                
                setLanguage(currentLanguage);
            }

            handleInitialLoad();

            window.addEventListener('popstate', handleInitialLoad);

            document.getElementById('current-year').textContent = new Date().getFullYear();
        });