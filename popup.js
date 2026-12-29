document.addEventListener('DOMContentLoaded', () => {
    const exportBtn = document.getElementById('exportBtn');
    const formatSelect = document.getElementById('format'); 
    const customSelect = document.getElementById('customFormatSelect');
    const selectedFormatText = document.getElementById('selectedFormatText');
    const formatOptions = document.getElementById('formatOptions');
    const formatOptionsList = formatOptions.querySelectorAll('.custom-option');
    const statusDiv = document.getElementById('status');
    const encryptCheck = document.getElementById('encryptCheck');
    const passwordWrapper = document.getElementById('passwordWrapper');
    const passwordInput = document.getElementById('passwordInput');
    const confirmPasswordInput = document.getElementById('confirmPasswordInput');
    const matchStatus = document.getElementById('matchStatus');
    const messageListEl = document.getElementById('messageList');
    const selectedCountEl = document.getElementById('selectedCount');
    const searchInput = document.getElementById('searchInput');
    const selectAllBtn = document.getElementById('selectAllBtn');
    const selectUserBtn = document.getElementById('selectUserBtn');
    const selectLumoBtn = document.getElementById('selectLumoBtn');
    const deselectAllBtn = document.getElementById('deselectAllBtn');
    const tooltipCheck = document.getElementById('tooltipCheck');
    const btnText = exportBtn.querySelector('.btn-text');
    const loader = exportBtn.querySelector('.loader');
    const floatingTooltip = document.getElementById('floatingTooltip');

    const extractCodeBtn = document.getElementById('extractCodeBtn');
    const codeExtractModal = document.getElementById('codeExtractModal');
    const closeCodeModalBtn = document.getElementById('closeCodeModalBtn');
    const codeListEl = document.getElementById('codeList');
    const codeCountEl = document.getElementById('codeCount');
    const selectAllCodeBtn = document.getElementById('selectAllCodeBtn');
    const deselectAllCodeBtn = document.getElementById('deselectAllCodeBtn');
    const exportCodeMdBtn = document.getElementById('exportCodeMdBtn');
    const exportCodeTxtBtn = document.getElementById('exportCodeTxtBtn');
    let extractedCodes = []; 
    
       
    const securityBtn = document.getElementById('securityBtn');
    const securityModal = document.getElementById('securityModal');
    const closeSecurityBtn = document.getElementById('closeSecurityBtn');
    const envStatusEl = document.getElementById('envStatus');
    const runEnvCheckBtn = document.getElementById('runEnvCheckBtn');
    const extListEl = document.getElementById('extList');
    const scanExtBtn = document.getElementById('scanExtBtn');
    const injectStatusEl = document.getElementById('injectStatus');
    const runInjectTestBtn = document.getElementById('runInjectTestBtn');
    const permListEl = document.getElementById('permList');
     
    const integrityStatusEl = document.getElementById('integrityStatus');
    const runIntegrityCheckBtn = document.getElementById('runIntegrityCheckBtn');




    const findReplaceCheck = document.getElementById('findReplaceCheck');
    const findReplaceWrapper = document.getElementById('findReplaceWrapper');
    const findInput = document.getElementById('findInput');
    const replaceInput = document.getElementById('replaceInput');
    const caseSensitiveCheck = document.getElementById('caseSensitiveCheck');
    const replaceCountEl = document.getElementById('replaceCount');

    const helpBtn = document.getElementById('helpBtn');
    const helpModal = document.getElementById('helpModal');
    const closeHelpBtn = document.getElementById('closeHelpBtn');
    const helpBodyEl = document.getElementById('helpBody');

    const smartReplyBtn = document.getElementById('smartReplyBtn');
    const smartReplyModal = document.getElementById('smartReplyModal');
    const closeSmartReplyBtn = document.getElementById('closeSmartReplyBtn');
    const suggestionListEl = document.getElementById('suggestionList');
    const refreshSuggestionsBtn = document.getElementById('refreshSuggestionsBtn');
    const autoSendCheck = document.getElementById('autoSendCheck');

    const customReplyInput = document.getElementById('customReplyInput');
    const addCustomReplyBtn = document.getElementById('addCustomReplyBtn');
    const customRepliesListEl = document.getElementById('customRepliesList');



    let allMessages = [];
    let selectedIndices = new Set();
    let currentFilter = '';
    let tooltipTimeout = 0;
    let isMouseOverTooltip = false;
   
    let isDraggingTooltip = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragInitialLeft = 0;
    let dragInitialTop = 0;
    let currentTooltipHeader = null;
    

    formatOptionsList.forEach(opt => {
    if (opt.getAttribute('data-value') === formatSelect.value) {
    opt.classList.add('selected');
    }
    });




    const resizeBtn = document.getElementById('resizeBtn');
    const resizeIcon = document.getElementById('resizeIcon');
    let isLarge = false;

    const SMALL_WIDTH = 420;
    const SMALL_HEIGHT = 550;
    const LARGE_WIDTH = 950;
    const LARGE_HEIGHT = 800;

    const toggleResize = () => {
        isLarge = !isLarge;
        
        document.body.style.transition = 'none';
        
        if (isLarge) {
            document.body.classList.add('large-mode');
            resizeIcon.textContent = '✕'; 
            resizeBtn.title = "Restore Small Size";
        } else {
            document.body.classList.remove('large-mode');
            resizeIcon.textContent = '⛶'; 
            resizeBtn.title = "Expand Window";
        }
        
        requestAnimationFrame(() => {
            window.resizeTo(isLarge ? LARGE_WIDTH : SMALL_WIDTH, isLarge ? LARGE_HEIGHT : SMALL_HEIGHT);
            requestAnimationFrame(() => {
                document.body.style.transition = '';
            });
        });
    };

    if (resizeBtn) {
        resizeBtn.addEventListener('click', toggleResize);
    }

    const settingsBtn = document.getElementById('settingsBtn');
    const aboutModal = document.getElementById('aboutModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (settingsBtn && aboutModal) {
        settingsBtn.addEventListener('click', () => {
            aboutModal.classList.add('active');
        });

        closeModalBtn.addEventListener('click', () => {
            aboutModal.classList.remove('active');
        });

        aboutModal.addEventListener('click', (e) => {
            if (e.target === aboutModal) {
                aboutModal.classList.remove('active');
            }
        });
    }


        if (securityBtn && securityModal) {
        securityBtn.addEventListener('click', () => {
            securityModal.classList.remove('hidden');
            securityModal.classList.add('active');
            loadPermissions();
        });

        closeSecurityBtn.addEventListener('click', () => {
            securityModal.classList.remove('active');
            securityModal.classList.add('hidden');
        });

        securityModal.addEventListener('click', (e) => {
            if (e.target === securityModal) {
                securityModal.classList.remove('active');
                securityModal.classList.add('hidden');
            }
        });
    }



    if (helpBtn && helpModal) {
        helpBtn.addEventListener('click', () => {
            helpModal.classList.remove('hidden');
            helpModal.classList.add('active');
        });

        closeHelpBtn.addEventListener('click', () => {
            helpModal.classList.remove('active');
            helpModal.classList.add('hidden');
        });

        helpModal.addEventListener('click', (e) => {
            if (e.target === helpModal) {
                helpModal.classList.remove('active');
                helpModal.classList.add('hidden');
            }
        });
    }


    const setStatus = (message, type = '') => {
        statusDiv.textContent = message;
        statusDiv.className = 'status ' + type;
        if (message) {
            setTimeout(() => {
                statusDiv.textContent = '';
                statusDiv.className = 'status';
            }, 4000);
        }
    };

    const setLoading = (loading) => {
        exportBtn.disabled = loading;
        if (loading) {
            exportBtn.classList.add('loading');
        } else {
            exportBtn.classList.remove('loading');
        }
    };

    const sanitizeFilename = (name) => {
        let clean = String(name || '').trim();
        clean = clean.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim();
        return clean || 'lumo-chat-export';
    };

    const getTitlePart = async (tab, fallback) => {
        let titlePart = fallback;
        const filenameInput = document.getElementById('filenameInput');
        if (filenameInput) {
            const customName = filenameInput.value.trim();
            if (customName) {
                return sanitizeFilename(customName);
            }
        }
        try {
            const titleResult = await browser.tabs.executeScript(tab.id, { code: `
                (function() {
                    const chatBtn = document.querySelector('.conversation-header-title-view button');
                    const chatTitle = chatBtn ? chatBtn.textContent.trim() : '';
                    const projEl = document.querySelector('h1.project-detail-title');
                    const projectTitle = projEl ? projEl.textContent.trim() : '';
                    return (chatTitle || projectTitle || '');
                })();
            ` });
            if (titleResult && titleResult[0]) {
                const raw = String(titleResult[0]).trim();
                if (raw) titlePart = raw;
            }
        } catch (e) {
            console.error('Failed to extract title:', e);
        }
        return sanitizeFilename(titlePart);
    };

    const checkPasswordMatch = () => {
        const pass1 = passwordInput.value;
        const pass2 = confirmPasswordInput.value;
        if (pass1 && pass2) {
            if (pass1 === pass2) {
                matchStatus.classList.add('hidden');
                return true;
            } else {
                matchStatus.classList.remove('hidden');
                return false;
            }
        } else {
            matchStatus.classList.add('hidden');
            return false;
        }
    };

    encryptCheck.addEventListener('change', () => {
        if (encryptCheck.checked) {
            passwordWrapper.classList.remove('hidden');
            passwordInput.focus();
        } else {
            passwordWrapper.classList.add('hidden');
            passwordInput.value = '';
            confirmPasswordInput.value = '';
            matchStatus.classList.add('hidden');
        }
    });

    
    findReplaceCheck.addEventListener('change', () => {
        if (findReplaceCheck.checked) {
            findReplaceWrapper.classList.remove('hidden');
            findInput.focus();
        } else {
            findReplaceWrapper.classList.add('hidden');
            findInput.value = '';
            replaceInput.value = '';
            replaceCountEl.textContent = '';
            caseSensitiveCheck.checked = false;
        }
    });


        const applyFindReplace = (text) => {
        if (!findReplaceCheck.checked) return text;
        const findStr = findInput.value;
        const replaceStr = replaceInput.value;
        
        if (!findStr) return text;

        const findList = findStr.split(',').map(s => s.trim()).filter(s => s.length > 0);
        const replaceList = replaceStr.split(',').map(s => s.trim());

        let result = text;

        for (let i = 0; i < findList.length; i++) {
            const find = findList[i];
            const replace = i < replaceList.length ? replaceList[i] : '';

            if (caseSensitiveCheck.checked) {
                result = result.split(find).join(replace);
            } else {
                const regex = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
                result = result.replace(regex, replace);
            }
        }

        return result;
    };



        const updateReplaceCount = () => {
        if (!findReplaceCheck.checked || !findInput.value) {
            replaceCountEl.textContent = '';
            return;
        }
        const findStr = findInput.value;
        const findList = findStr.split(',').map(s => s.trim()).filter(s => s.length > 0);
        
        if (findList.length === 0) {
            replaceCountEl.textContent = '';
            return;
        }

        let totalCount = 0;

        allMessages.forEach(m => {
            const text = m.content;
            findList.forEach(find => {
                if (caseSensitiveCheck.checked) {
                    const parts = text.split(find);
                    totalCount += parts.length - 1;
                } else {
                    const regex = new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
                    const matches = text.match(regex);
                    if (matches) totalCount += matches.length;
                }
            });
        });

        replaceCountEl.textContent = totalCount + ' match' + (totalCount !== 1 ? 'es' : '');
    };



    findInput.addEventListener('input', updateReplaceCount);
    replaceInput.addEventListener('input', updateReplaceCount);
    caseSensitiveCheck.addEventListener('change', updateReplaceCount);



    passwordInput.addEventListener('input', checkPasswordMatch);
    confirmPasswordInput.addEventListener('input', checkPasswordMatch);

    const deriveKey = async (password, salt) => {
        const enc = new TextEncoder();
        const keyMaterial = await window.crypto.subtle.importKey(
            "raw",
            enc.encode(password),
            { name: "PBKDF2" },
            false,
            ["deriveKey"]
        );
        return window.crypto.subtle.deriveKey(
            {
                name: "PBKDF2",
                salt: salt,
                iterations: 100000,
                hash: "SHA-256"
            },
            keyMaterial,
            { name: "AES-GCM", length: 256 },
            false,
            ["encrypt"]
        );
    };

    const encryptData = async (dataString, password) => {
        const enc = new TextEncoder();
        const salt = window.crypto.getRandomValues(new Uint8Array(16));
        const iv = window.crypto.getRandomValues(new Uint8Array(12));
        const key = await deriveKey(password, salt);
        const encodedData = enc.encode(dataString);
        const encryptedContent = await window.crypto.subtle.encrypt(
            { name: "AES-GCM", iv: iv },
            key,
            encodedData
        );
        const packageData = new Uint8Array(salt.length + iv.length + encryptedContent.byteLength);
        packageData.set(salt, 0);
        packageData.set(iv, salt.length);
        packageData.set(new Uint8Array(encryptedContent), salt.length + iv.length);
        return packageData;
    };



        const escapeHtml = (text) => {
        if (!text) return '';
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
        };
        const htmlToMarkdown = (html) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const temp = doc.body;
                  
        const walk = (node) => {
            if (node.nodeType === 3) return node.nodeValue;
            if (node.nodeType !== 1) return '';
            
            const tag = node.tagName;
            if (['SCRIPT','STYLE','SVG'].includes(tag)) return '';
            if (tag === 'BR') return '\n';
            
            const kids = Array.from(node.childNodes).map(walk).join('');
            
            if (tag === 'PRE') return '\n```\n' + node.textContent + '\n```\n';
            if (tag === 'CODE') return '`' + kids + '`';
            if (tag === 'STRONG' || tag === 'B') return '**' + kids + '**';
            if (tag === 'EM' || tag === 'I') return '*' + kids + '*';
            if (tag === 'A') {
                const href = node.getAttribute('href');
                return href ? '[' + kids + '](' + href + ')' : kids;
            }
            if (tag === 'LI') return '- ' + kids + '\n';
            if (tag === 'H1') return '# ' + kids + '\n\n';
            if (tag === 'H2') return '## ' + kids + '\n\n';
            if (tag === 'H3') return '### ' + kids + '\n\n';
            if (tag === 'H4') return '#### ' + kids + '\n\n';
            if (tag === 'H5') return '##### ' + kids + '\n\n';
            if (tag === 'H6') return '###### ' + kids + '\n\n';
            if (tag === 'BLOCKQUOTE') return '> ' + kids + '\n';
            if (tag === 'HR') return '\n---\n';
            if (tag === 'P') return kids + '\n\n';
            if (tag === 'UL' || tag === 'OL') return kids + '\n';
            if (tag === 'DIV' || tag === 'SECTION') return kids + '\n';
            
            return kids;
        };
        
        return walk(temp).replace(/\n{3,}/g, '\n\n').trim();
    };


          const scanPage = async () => {
        const clearElement = (el) => {
            while (el.firstChild) {
                el.removeChild(el.firstChild);
            }
        };

        const createMessage = (text, color = '#a0a0b0') => {
            const div = document.createElement('div');
            div.className = 'loading-list';
            div.style.color = color;
            div.textContent = text;
            return div;
        };

        clearElement(messageListEl);

        messageListEl.appendChild(createMessage('Scanning chat...'));

        const script = `
            (function() {
                const messages = [];
                const selectors = [
                    '.assistant-msg-container, .user-msg-container',
                    '[class*="msg-container"]',
                    '.message-container',
                    'article',
                    '[data-testid="message"]',
                    '.chat-message'
                ];
                
                let containers = [];
                for (let sel of selectors) {
                    const found = document.querySelectorAll(sel);
                    if (found.length > 0) {
                        containers = Array.from(found);
                        break;
                    }
                }

                if (containers.length === 0) {
                    return [];
                }

                containers.forEach(container => {
                    const isUser = container.classList.contains('user-msg-container') || 
                                   container.classList.contains('user') ||
                                   container.getAttribute('data-role') === 'user';
                    
                    let content = '';
                    let images = [];
                    
                    const textSelectors = [
                        '.whitespace-pre-line',
                        '.progressive-markdown-content',
                        '[class*="content"]',
                        'p',
                        'div',
                        '[class*="text"]'
                    ];

                    for (let tSel of textSelectors) {
                        const textEl = container.querySelector(tSel);
                        if (textEl && textEl.textContent.trim().length > 10) {
                            content = textEl.textContent.trim();
                            break;
                        }
                    }

                    const imgEls = container.querySelectorAll('.inline-image-card img, img[alt="Generated image"]');
                    imgEls.forEach(function(img) {
                        try {
                            var canvas = document.createElement('canvas');
                            canvas.width = img.naturalWidth;
                            canvas.height = img.naturalHeight;
                            if (canvas.width > 0 && canvas.height > 0) {
                                canvas.getContext('2d').drawImage(img, 0, 0);
                                images.push({
                                    src: canvas.toDataURL('image/png'),
                                    alt: img.alt || 'Generated image'
                                });
                            }
                        } catch (e) {}
                    });

                    if (content || images.length > 0) {
                        messages.push({
                            role: isUser ? 'user' : 'assistant',
                            content: content,
                            images: images
                        });
                    }
                });
                
                return messages;
            })();
        `;

        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            const result = await browser.tabs.executeScript(tab.id, { code: script });
            
            if (result && result[0]) {
                allMessages = result[0];
                renderList();
            } else {
                clearElement(messageListEl);
                messageListEl.appendChild(createMessage('No messages found. Are you on a chat page?', '#ff6b6b'));
            }
        } catch (err) {
            clearElement(messageListEl);
            const errDiv = createMessage('Error scanning page: ' + err.message, '#ff6b6b');
            messageListEl.appendChild(errDiv);
            console.error(err);
        }
    };




        const renderList = () => {
        while (messageListEl.firstChild) {
            messageListEl.removeChild(messageListEl.firstChild);
        }

        if (allMessages.length === 0) {
            const emptyMsg = document.createElement('div');
            emptyMsg.className = 'loading-list';
            emptyMsg.textContent = 'No messages found.';
            messageListEl.appendChild(emptyMsg);
            updateCount();
            return;
        }



        const filterLower = currentFilter.toLowerCase();
        const tooltipsEnabled = tooltipCheck.checked;

        allMessages.forEach((msg, index) => {
            const matchesFilter = filterLower === '' || 
                                  msg.content.toLowerCase().includes(filterLower) ||
                                  msg.role.toLowerCase().includes(filterLower);

            const item = document.createElement('div');
            item.className = 'list-item';
            item.dataset.index = index;
            
            if (!matchesFilter) {
                item.classList.add('hidden');
            }
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = selectedIndices.has(index);
            checkbox.dataset.index = index;
            
            if (!matchesFilter) {
                checkbox.disabled = true;
            }
            
            const rowContentDiv = document.createElement('div');
            rowContentDiv.className = 'list-item-content';

            const roleSpan = document.createElement('div');
            roleSpan.className = `list-item-role ${msg.role}`;
            roleSpan.textContent = msg.role === 'user' ? 'You' : 'Lumo';
            
            const textSpan = document.createElement('div');
            textSpan.className = 'list-item-content-text';
            let displayText = msg.content ? msg.content.substring(0, 60) + (msg.content.length > 60 ? '...' : '') : '';
            if (msg.images && msg.images.length > 0) {
                const imgCount = msg.images.length;
                displayText = displayText ? displayText + ' \uD83D\uDCF7' : '\uD83D\uDCF7 ' + (imgCount > 1 ? imgCount + ' images' : 'image');
            }
            textSpan.textContent = displayText || '(empty)';
            
            rowContentDiv.appendChild(roleSpan);
            rowContentDiv.appendChild(textSpan);
            item.appendChild(checkbox);
            item.appendChild(rowContentDiv);
            
            if (tooltipsEnabled) {
                item.addEventListener('mouseenter', () => {
                    if (!matchesFilter) return;
                    clearTimeout(tooltipTimeout);
                    
                   while (floatingTooltip.firstChild) {
                   floatingTooltip.removeChild(floatingTooltip.firstChild);
                    }
                    
                    const header = document.createElement('div');
                    header.className = 'tooltip-header';
                    header.textContent = msg.role === 'user' ? 'You' : 'Lumo';
                    floatingTooltip.appendChild(header);

                    const tooltipContentDiv = document.createElement('div');
                    tooltipContentDiv.className = 'tooltip-content';
                    
                    if (filterLower) {
                        const escapedFilter = filterLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                        const regex = new RegExp(`(${escapedFilter})`, 'gi');
                        const parts = msg.content.split(regex);
                        parts.forEach(part => {
                            if (part.toLowerCase() === filterLower) {
                                const span = document.createElement('span');
                                span.className = 'highlight-match';
                                span.textContent = part;
                                tooltipContentDiv.appendChild(span);
                            } else {
                                tooltipContentDiv.appendChild(document.createTextNode(part));
                            }
                        });
                    } else {
                        tooltipContentDiv.textContent = msg.content;
                    }
                    floatingTooltip.appendChild(tooltipContentDiv);

                    if (msg.images && msg.images.length > 0) {
                        const imgContainer = document.createElement('div');
                        imgContainer.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid #3a3a5a';
                        msg.images.forEach(img => {
                            const imgEl = document.createElement('img');
                            imgEl.src = img.src;
                            imgEl.alt = img.alt;
                            imgEl.style.cssText = 'max-width:100%;border-radius:6px;max-height:300px;object-fit:contain';
                            imgContainer.appendChild(imgEl);
                        });
                        floatingTooltip.appendChild(imgContainer);
                    }

                    header.addEventListener('mousedown', (e) => {
                        isDraggingTooltip = true;
                        currentTooltipHeader = header;
                        dragStartX = e.clientX;
                        dragStartY = e.clientY;
                        dragInitialLeft = floatingTooltip.offsetLeft;
                        dragInitialTop = floatingTooltip.offsetTop;
                        floatingTooltip.style.cursor = 'grabbing';
                        e.preventDefault();
                    });

                    const rect = item.getBoundingClientRect();
                    let top = rect.bottom + 5;
                    let left = rect.left + 30;
                    
                    if (left + 340 > window.innerWidth) left = window.innerWidth - 350;
                    if (left < 5) left = 5;
                    if (top + 400 > window.innerHeight) top = rect.top - 410;
                    if (top < 5) top = 5;
                    
                    floatingTooltip.style.top = `${top}px`;
                    floatingTooltip.style.left = `${left}px`;
                    floatingTooltip.classList.add('visible');
                });
                
                item.addEventListener('mouseleave', () => {
                    clearTimeout(tooltipTimeout);
                    tooltipTimeout = setTimeout(() => {
                        if (!isMouseOverTooltip) {
                            floatingTooltip.classList.remove('visible');
                            if (isDraggingTooltip) {
                                isDraggingTooltip = false;
                                currentTooltipHeader = null;
                                floatingTooltip.style.cursor = 'grab';
                            }
                        }
                    }, 200);
                });
            }
            
            item.addEventListener('click', (e) => {
                if (e.target === checkbox) return;
                if (matchesFilter) {
                    checkbox.checked = !checkbox.checked;
                    toggleSelection(index, checkbox.checked);
                }
            });
            
            checkbox.addEventListener('change', () => {
                if (matchesFilter) {
                    toggleSelection(index, checkbox.checked);
                }
            });
            
            messageListEl.appendChild(item);
        });
        
        updateCount();
    };

    floatingTooltip.addEventListener('mouseenter', () => {
        isMouseOverTooltip = true;
        clearTimeout(tooltipTimeout);
    });

    floatingTooltip.addEventListener('mouseleave', () => {
        isMouseOverTooltip = false;
        clearTimeout(tooltipTimeout);
        floatingTooltip.classList.remove('visible');
    });

    document.addEventListener('click', (e) => {
        if (floatingTooltip.classList.contains('visible')) {
            if (!floatingTooltip.contains(e.target)) {
                floatingTooltip.classList.remove('visible');
            }
        }
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDraggingTooltip || !currentTooltipHeader) return;
        const clientX = e.clientX;
        const clientY = e.clientY;
        const deltaX = clientX - dragStartX;
        const deltaY = clientY - dragStartY;
        floatingTooltip.style.left = `${dragInitialLeft + deltaX}px`;
        floatingTooltip.style.top = `${dragInitialTop + deltaY}px`;
    });

    document.addEventListener('mouseup', () => {
        if (isDraggingTooltip) {
            isDraggingTooltip = false;
            currentTooltipHeader = null;
            floatingTooltip.style.cursor = 'grab';
        }
    });

    tooltipCheck.addEventListener('change', () => {
        renderList(); 
    });

    const toggleSelection = (index, isSelected) => {
        if (isSelected) {
            selectedIndices.add(index);
        } else {
            selectedIndices.delete(index);
        }
        updateCount();
    };

    const updateCount = () => {
        selectedCountEl.textContent = `${selectedIndices.size} message${selectedIndices.size !== 1 ? 's' : ''} selected`;
        exportBtn.disabled = selectedIndices.size === 0;
        if (selectedIndices.size === 0) {
            exportBtn.querySelector('.btn-text').textContent = 'Select Messages';
        } else {
            exportBtn.querySelector('.btn-text').textContent = 'Export Selected';
        }

        const statsEl = document.getElementById('exportStats');
        if (selectedIndices.size === 0) {
            statsEl.textContent = '';
            return;
        }

        const selectedMsgs = Array.from(selectedIndices).map(i => allMessages[i]);
        const totalWords = selectedMsgs.reduce((sum, m) => sum + m.content.split(/\s+/).filter(w => w).length, 0);
        const jsonSize = new Blob([JSON.stringify(selectedMsgs)]).size;
        const sizeKB = (jsonSize / 1024).toFixed(1);

        statsEl.textContent = `${totalWords.toLocaleString()} words · ${sizeKB} KB`;
    };

    const selectAllVisible = () => {
        const items = messageListEl.children;
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            if (!item.classList.contains('hidden')) {
                const index = parseInt(item.querySelector('input').dataset.index);
                selectedIndices.add(index);
                item.querySelector('input').checked = true;
            }
        }
        updateCount();
    };

    const selectUserVisible = () => {
        selectedIndices.clear();
        const items = messageListEl.children;
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            if (!item.classList.contains('hidden')) {
                const index = parseInt(item.querySelector('input').dataset.index);
                const msg = allMessages[index];
                if (msg.role === 'user') {
                    selectedIndices.add(index);
                    item.querySelector('input').checked = true;
                } else {
                    item.querySelector('input').checked = false;
                }
            }
        }
        updateCount();
    };

    const selectLumoVisible = () => {
        selectedIndices.clear();
        const items = messageListEl.children;
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            if (!item.classList.contains('hidden')) {
                const index = parseInt(item.querySelector('input').dataset.index);
                const msg = allMessages[index];
                if (msg.role === 'assistant') {
                    selectedIndices.add(index);
                    item.querySelector('input').checked = true;
                } else {
                    item.querySelector('input').checked = false;
                }
            }
        }
        updateCount();
    };

    const deselectAll = () => {
        selectedIndices.clear();
        const items = messageListEl.children;
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const checkbox = item.querySelector('input');
            if (!item.classList.contains('hidden')) {
                checkbox.checked = false;
            }
        }
        updateCount();
    };
    
    customSelect.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = customSelect.classList.contains('open');
        
  
        document.querySelectorAll('.custom-select').forEach(sel => {
            sel.classList.remove('open');
            sel.querySelector('.custom-options').classList.add('hidden');
        });

        if (!isOpen) {
            customSelect.classList.add('open');
            formatOptions.classList.remove('hidden');
        }
    });

    formatOptionsList.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const value = option.getAttribute('data-value');
            const text = option.textContent;

            
            formatSelect.value = value;

           
            selectedFormatText.textContent = text;

           
            formatOptionsList.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');

          
            customSelect.classList.remove('open');
            formatOptions.classList.add('hidden');
        });
    });

    document.addEventListener('click', (e) => {
        if (!customSelect.contains(e.target)) {
            customSelect.classList.remove('open');
            formatOptions.classList.add('hidden');
        }
    });
    searchInput.addEventListener('input', (e) => {
        currentFilter = e.target.value;
        renderList();
    });

    selectAllBtn.addEventListener('click', selectAllVisible);
    selectUserBtn.addEventListener('click', selectUserVisible);
    selectLumoBtn.addEventListener('click', selectLumoVisible);
    deselectAllBtn.addEventListener('click', deselectAll);

    exportBtn.addEventListener('click', async () => {
        if (selectedIndices.size === 0) {
            setStatus('Please select at least one message.', 'error');
            return;
        }

        const format = formatSelect.value;
        const isEncrypted = encryptCheck.checked;
        const password = passwordInput.value.trim();

        if (isEncrypted && !password) {
            setStatus('Please enter a password.', 'error');
            return;
        }
        if (isEncrypted && password.length < 8) {
            setStatus('Password must be at least 8 characters.', 'error');
            return;
        }
        if (isEncrypted && password !== confirmPasswordInput.value.trim()) {
            setStatus('Passwords do not match.', 'error');
            return;
        }

        setStatus('', '');
        setLoading(true);

        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            if (!tab.url.includes('lumo.proton.me')) {
                setStatus('Please open a Lumo chat page first.', 'error');
                setLoading(false);
                return;
            }

            const titlePart = await getTitlePart(tab, 'lumo-chat-export');

            const timestamp = new Date().toISOString().slice(0, 10);
            let content, mimeType, extension, filename;

            if (isEncrypted) {
                    const filteredMessages = Array.from(selectedIndices).map(i => {
                    const msg = { ...allMessages[i] };
                    msg.content = applyFindReplace(msg.content);
                    if (msg.rawHtml) msg.rawHtml = applyFindReplace(msg.rawHtml);
                    return msg;
                });
                const jsonString = JSON.stringify({
                    exportedAt: new Date().toISOString(),
                    totalMessages: filteredMessages.length,
                    messages: filteredMessages
                });
                const encryptedBuffer = await encryptData(jsonString, password);
                content = encryptedBuffer;
                mimeType = 'application/octet-stream';
                extension = 'json.enc';
                filename = `${titlePart}-${timestamp}.${extension}`;
            } else {
                                const filteredMessages = Array.from(selectedIndices).map(i => {
                    const msg = { ...allMessages[i] };
                    msg.content = applyFindReplace(msg.content);
                    if (msg.rawHtml) msg.rawHtml = applyFindReplace(msg.rawHtml);
                    return msg;
                });

                if (format === '2') {
                    content = filteredMessages.map(m => {
                        let txt = `[${m.role.toUpperCase()}]:\n${m.content}\n`;
                        if (m.images && m.images.length > 0) {
                            txt += `[Images: ${m.images.map(img => img.alt).join(', ')}]\n`;
                        }
                        return txt;
                    }).join('\n---\n');
                    mimeType = 'text/plain';
                    extension = 'txt';
                    filename = `${titlePart}-${timestamp}.${extension}`;
                } else if (format === '3') {
                    let html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Lumo Chat Export</title><style>body{font-family:sans-serif;max-width:800px;margin:2rem auto;padding:0 1rem;line-height:1.6;background:#fafafa}.message{margin-bottom:1.5rem;padding:1rem;border-radius:8px}.user{background:#e3f2fd}.assistant{background:#f5f5f5}.role{font-weight:bold;margin-bottom:0.5rem;color:#555;text-transform:uppercase;font-size:12px}.content{white-space:pre-wrap}.images{display:flex;flex-wrap:wrap;gap:12px;margin-top:12px}.images img{max-width:100%;border-radius:8px;max-height:400px;object-fit:contain}</style></head><body><h1>Lumo Chat Export - ${timestamp}</h1>`;
                    filteredMessages.forEach(m => {
                        const safeContent = m.content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                        html += `<div class="message ${m.role}"><div class="role">${m.role.toUpperCase()}</div><div class="content">${safeContent}</div>`;
                        if (m.images && m.images.length > 0) {
                            html += '<div class="images">';
                            m.images.forEach(img => {
                                const safeAlt = img.alt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                                html += `<img src="${img.src}" alt="${safeAlt}" />`;
                            });
                            html += '</div>';
                        }
                        html += `</div>\n`;
                    });
                    html += '</body></html>';
                    content = html;
                    mimeType = 'text/html';
                    extension = 'html';
                    filename = `${titlePart}-${timestamp}.${extension}`;
                } else if (format === '4') {
                    let md = `# Lumo Chat Export\n\n`;
                    md += `**Date:** ${timestamp}\n\n`;
                    md += `---\n\n`;
                    
                    filteredMessages.forEach(m => {
                        const roleTitle = m.role === 'user' ? 'You' : 'Lumo';
                        if (m.role === 'assistant' && m.rawHtml) {
                            md += `**${roleTitle}:**\n${htmlToMarkdown(m.rawHtml)}\n\n`;
                        } else {
                            md += `**${roleTitle}:**\n${m.content}\n\n`;
                        }
                        if (m.images && m.images.length > 0) {
                            m.images.forEach(img => {
                                md += `![${img.alt}](${img.src})\n\n`;
                            });
                        }
                    });
                    
                    content = md;
                    mimeType = 'text/markdown';
                    extension = 'md';
                    filename = `${titlePart}-${timestamp}.md`;
                    } else if (format === '5') {
                    const jsonString = JSON.stringify({
                        exportedAt: new Date().toISOString(),
                        totalMessages: filteredMessages.length,
                        messages: filteredMessages
                    });
                    const base64Content = btoa(unescape(encodeURIComponent(jsonString)));
                    content = base64Content;
                    mimeType = 'text/plain';
                    extension = 'txt';
                    filename = `${titlePart}-${timestamp}.${extension}`;
                } else {
                    content = JSON.stringify({
                        exportedAt: new Date().toISOString(),
                        totalMessages: filteredMessages.length,
                        messages: filteredMessages
                    }, null, 2);
                    mimeType = 'application/json';
                    extension = 'json';
                    filename = `${titlePart}-${timestamp}.${extension}`;
                }


            }

            const blob = new Blob([content], { type: mimeType });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            const msg = isEncrypted 
                ? `Encrypted and exported ${selectedIndices.size} messages!` 
                : `Exported ${selectedIndices.size} messages successfully!`;
            setStatus(msg, 'success');

        } catch (error) {
            console.error(error);
            setStatus('Error: ' + error.message, 'error');
        } finally {
            setLoading(false);
        }
    });

  


    const scanCodeBlocks = async () => {
        extractCodeBtn.disabled = true;
        extractCodeBtn.classList.add('loading');
        
        const script = `
            (function() {
                const codes = document.querySelectorAll('code[class^="language-"]');
                const results = [];
                codes.forEach((code, i) => {
                    const className = code.className;
                    const match = className.match(/language-(\\w+)/);
                    const lang = match ? match[1] : 'text';
                    const text = code.textContent.trim();
                    const preview = text.split('\\n').slice(0, 2).join(' | ');
                    results.push({
                        index: i + 1,
                        lang: lang,
                        code: text,
                        preview: preview
                    });
                });
                return results;
            })();
        `;

        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            const result = await browser.tabs.executeScript(tab.id, { code: script });
            
            if (result && result[0]) {
                extractedCodes = result[0];
                renderCodeList();
                codeExtractModal.classList.remove('hidden');
                codeExtractModal.classList.add('active');
            } else {
                setStatus('No code blocks found.', 'error');
            }
        } catch (err) {
            setStatus('Error scanning code: ' + err.message, 'error');
        } finally {
            extractCodeBtn.disabled = false;
            extractCodeBtn.classList.remove('loading');
        }
    };

    const renderCodeList = () => {
            while (codeListEl.firstChild) {
            codeListEl.removeChild(codeListEl.firstChild);
        }
        codeCountEl.textContent = extractedCodes.length;
        
        extractedCodes.forEach((item, idx) => {
            const row = document.createElement('div');
            row.className = 'list-item';
            row.style.borderBottom = '1px solid #2a2a4a';
            row.style.padding = '8px';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = true;
            checkbox.dataset.index = idx;
            
            const content = document.createElement('div');
            content.className = 'list-item-content';
            
            const langBadge = document.createElement('span');
            langBadge.className = 'list-item-role';
            langBadge.textContent = item.lang.toUpperCase();
            langBadge.style.marginRight = '8px';
            
            const preview = document.createElement('div');
            preview.className = 'list-item-content-text';
            preview.textContent = item.preview;
            
            content.appendChild(langBadge);
            content.appendChild(preview);
            
            row.appendChild(checkbox);
            row.appendChild(content);
 
                        if (tooltipCheck.checked) {
                row.addEventListener('mouseenter', () => {
                    clearTimeout(tooltipTimeout);
                    floatingTooltip.innerHTML = '';
                    const header = document.createElement('div');
                    header.className = 'tooltip-header';
                    header.textContent = `Snippet ${idx + 1}: ${item.lang.toUpperCase()}`;
                    floatingTooltip.appendChild(header);
                    const tooltipContentDiv = document.createElement('div');
                    tooltipContentDiv.className = 'tooltip-content';
                    tooltipContentDiv.style.maxHeight = '300px';
                    tooltipContentDiv.style.overflowY = 'auto';
                    tooltipContentDiv.style.whiteSpace = 'pre-wrap';
                    tooltipContentDiv.style.fontFamily = 'monospace';
                    tooltipContentDiv.style.fontSize = '11px';
                    tooltipContentDiv.textContent = item.code;
                    floatingTooltip.appendChild(tooltipContentDiv);
                    header.addEventListener('mousedown', (e) => {
                        isDraggingTooltip = true;
                        currentTooltipHeader = header;
                        dragStartX = e.clientX;
                        dragStartY = e.clientY;
                        dragInitialLeft = floatingTooltip.offsetLeft;
                        dragInitialTop = floatingTooltip.offsetTop;
                        floatingTooltip.style.cursor = 'grabbing';
                        e.preventDefault();
                    });
                    const rect = row.getBoundingClientRect();
                    let top = rect.bottom + 5;
                    let left = rect.left + 30;
                    if (left + 340 > window.innerWidth) left = window.innerWidth - 350;
                    if (left < 5) left = 5;
                    if (top + 400 > window.innerHeight) top = rect.top - 410;
                    if (top < 5) top = 5;
                    floatingTooltip.style.top = `${top}px`;
                    floatingTooltip.style.left = `${left}px`;
                    floatingTooltip.classList.add('visible');
                });
                row.addEventListener('mouseleave', () => {
                    clearTimeout(tooltipTimeout);
                    tooltipTimeout = setTimeout(() => {
                        if (!isMouseOverTooltip) {
                            floatingTooltip.classList.remove('visible');
                            if (isDraggingTooltip) {
                                isDraggingTooltip = false;
                                currentTooltipHeader = null;
                                floatingTooltip.style.cursor = 'grab';
                            }
                        }
                    }, 200);
                });
            }




            codeListEl.appendChild(row);
        });
    };

    extractCodeBtn.addEventListener('click', scanCodeBlocks);

    closeCodeModalBtn.addEventListener('click', () => {
        codeExtractModal.classList.remove('active');
        codeExtractModal.classList.add('hidden');
    });

    selectAllCodeBtn.addEventListener('click', () => {
        codeListEl.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = true);
    });

    deselectAllCodeBtn.addEventListener('click', () => {
        codeListEl.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    });

    exportCodeMdBtn.addEventListener('click', async () => {
        const selected = extractedCodes.filter((_, i) => codeListEl.querySelectorAll('input[type="checkbox"]')[i].checked);
        if (selected.length === 0) { setStatus('Select at least one code block.', 'error'); return; }
        
        const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
        const titlePart = await getTitlePart(tab, 'lumo-code-extract');
        const timestamp = new Date().toISOString().slice(0, 10);

        let md = '# Extracted Code Blocks\n\n';
        selected.forEach((item, i) => {
            md += `## Snippet ${i+1}: ${item.lang.toUpperCase()}\n\n`;
            md += '```' + item.lang + '\n';
            md += item.code + '\n';
            md += '```\n\n';
            md += '---\n\n';
        });
        
        const blob = new Blob([md], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${titlePart}-${timestamp}.md`;
        a.click();
        URL.revokeObjectURL(url);
        setStatus(`Exported ${selected.length} code blocks!`, 'success');
        codeExtractModal.classList.remove('active');
        codeExtractModal.classList.add('hidden');
    });

    exportCodeTxtBtn.addEventListener('click', async () => {
        const selected = extractedCodes.filter((_, i) => codeListEl.querySelectorAll('input[type="checkbox"]')[i].checked);
        if (selected.length === 0) { setStatus('Select at least one code block.', 'error'); return; }
        
        const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
        const titlePart = await getTitlePart(tab, 'lumo-code-extract');
        const timestamp = new Date().toISOString().slice(0, 10);

        let txt = '';
        selected.forEach((item, i) => {
            txt += `--- Snippet ${i+1}: ${item.lang.toUpperCase()} ---\n\n`;
            txt += item.code + '\n\n';
        });
        
        const blob = new Blob([txt], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${titlePart}-${timestamp}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        setStatus(`Exported ${selected.length} code blocks!`, 'success');
        codeExtractModal.classList.remove('active');
        codeExtractModal.classList.add('hidden');
    });



    const loadPermissions = () => {
        browser.permissions.getAll().then(result => {
            const perms = result.permissions || [];
            permListEl.textContent = '';
            
            if (perms.length === 0) {
                permListEl.textContent = 'No permissions found.';
                return;
            }

            perms.forEach((p, index) => {
                let text = '';
                if (p === 'activeTab') text = '✅ activeTab: Access to the current tab only.';
                else if (p === 'downloads') text = '✅ downloads: Save files to your device.';
                else if (p === 'management') text = '✅ management: Scan for conflicting extensions.';
                else text = '⚠️ ' + p;

                const span = document.createElement('span');
                span.textContent = text;
                permListEl.appendChild(span);

                if (index < perms.length - 1) {
                    const br = document.createElement('br');
                    permListEl.appendChild(br);
                }
            });
        }).catch(() => {
            permListEl.textContent = 'Unable to load permissions.';
        });
    };



    const runEnvCheck = async () => {
        const clearElement = (el) => {
            while (el.firstChild) {
                el.removeChild(el.firstChild);
            }
        };

        const createText = (text) => {
            const span = document.createElement('span');
            span.textContent = text;
            return span;
        };

        clearElement(envStatusEl);
        const loadingMsg = createText('Running checks...');
        envStatusEl.appendChild(loadingMsg);
        envStatusEl.style.color = '#ffd700';
        
        const checks = [];
        
        try {
            if (window.crypto && window.crypto.subtle) {
                checks.push('✅ Web Crypto API: Available');
            } else {
                checks.push('❌ Web Crypto API: Missing');
            }
        } catch (e) {
            checks.push('❌ Web Crypto API: Error');
        }

        try {
            const tabs = await browser.tabs.query({ active: true, currentWindow: true });
            if (tabs.length > 0) checks.push('✅ Tabs API: Available');
            else checks.push('❌ Tabs API: Failed');
        } catch (e) {
            checks.push('❌ Tabs API: Error');
        }

        try {
            const manifest = browser.runtime.getManifest();
            checks.push(`✅ Manifest Version: ${manifest.manifest_version}`);
        } catch (e) {
            checks.push('❌ Manifest: Error');
        }

        clearElement(envStatusEl);

        checks.forEach((check, index) => {
            const span = createText(check);
            envStatusEl.appendChild(span);

            if (index < checks.length - 1) {
                const br = document.createElement('br');
                envStatusEl.appendChild(br);
            }
        });

        const spacer = document.createElement('br');
        envStatusEl.appendChild(spacer);
        const spacer2 = document.createElement('br');
        envStatusEl.appendChild(spacer2);

        const summary = document.createElement('strong');
        if (checks.every(c => c.startsWith('✅'))) {
            summary.textContent = 'Environment Healthy!';
            summary.style.color = '#51cf66';
            envStatusEl.style.color = '#51cf66';
        } else {
            summary.textContent = 'Issues Detected!';
            summary.style.color = '#ff6b6b';
            envStatusEl.style.color = '#ff6b6b';
        }
        envStatusEl.appendChild(summary);
    };








    const scanExtensions = async () => {
        const clearElement = (el) => {
            while (el.firstChild) {
                el.removeChild(el.firstChild);
            }
        };

        const createText = (text, color = null) => {
            const span = document.createElement('span');
            span.textContent = text;
            if (color) span.style.color = color;
            return span;
        };

        clearElement(extListEl);
        const loadingMsg = createText('Scanning...');
        extListEl.appendChild(loadingMsg);
        extListEl.style.color = '#ffd700';

        try {
            const extensions = await browser.management.getAll();
            const suspicious = [];
            const safe = [];

            extensions.forEach(ext => {
                const hasAllUrls = ext.permissions && ext.permissions.includes('<all_urls>');
                const name = ext.name.toLowerCase();
                const isSuspicious = hasAllUrls || name.includes('inject') || name.includes('scraper') || name.includes('monitor');

                if (isSuspicious) {
                  suspicious.push({ name: ext.name, label: 'Broad permissions' });
                } else {
                    safe.push(`${ext.name}`);
                }
            });

            clearElement(extListEl);
            extListEl.style.color = '#e0e0e0';

            if (suspicious.length > 0) {
                const title = createText('Potential Conflicts:');
                title.style.fontWeight = 'bold';
                extListEl.appendChild(title);

                const br = document.createElement('br');
                extListEl.appendChild(br);

                suspicious.forEach((item, index) => {
                    const warnSpan = createText('⚠️ ' + item.name, '#ff6b6b');
                    extListEl.appendChild(warnSpan);

                    const labelSpan = createText(' (' + item.label + ')');
                    extListEl.appendChild(labelSpan);

                    if (index < suspicious.length - 1) {
                        const brLine = document.createElement('br');
                        extListEl.appendChild(brLine);
                    }
                });

                const br2 = document.createElement('br');
                extListEl.appendChild(br2);
                const br3 = document.createElement('br');
                extListEl.appendChild(br3);
            }

            const safeTitle = createText('Safe Extensions (' + safe.length + '):');
            safeTitle.style.fontWeight = 'bold';
            extListEl.appendChild(safeTitle);

            const br4 = document.createElement('br');
            extListEl.appendChild(br4);

            safe.forEach((item, index) => {
                const span = createText(item);
                extListEl.appendChild(span);

                if (index < safe.length - 1) {
                    const brLine = document.createElement('br');
                    extListEl.appendChild(brLine);
                }
            });
        } catch (e) {
            clearElement(extListEl);
            const errSpan = createText('Error scanning extensions: ' + e.message, '#ff6b6b');
            extListEl.appendChild(errSpan);
        }
    };




    const runInjectionTest = async () => {
        const clearElement = (el) => {
            while (el.firstChild) {
                el.removeChild(el.firstChild);
            }
        };

        const createText = (text, color = null) => {
            const span = document.createElement('span');
            span.textContent = text;
            if (color) span.style.color = color;
            return span;
        };

        clearElement(injectStatusEl);
        const loadingMsg = createText('Testing injection...');
        injectStatusEl.appendChild(loadingMsg);
        injectStatusEl.style.color = '#ffd700';

        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            const result = await browser.tabs.executeScript(tab.id, { code: '1+1;' });

            clearElement(injectStatusEl);

            if (result && result[0] === 2) {
                const successSpan = createText('✅ Injection Successful. No blocking detected.', '#51cf66');
                injectStatusEl.appendChild(successSpan);
                injectStatusEl.style.color = '#51cf66';
            } else {
                const failSpan = createText('❌ Unexpected result from injection.', '#ff6b6b');
                injectStatusEl.appendChild(failSpan);
                injectStatusEl.style.color = '#ff6b6b';
            }
        } catch (e) {
            clearElement(injectStatusEl);
            const errorSpan = createText('❌ Injection Failed: ' + e.message, '#ff6b6b');
            injectStatusEl.appendChild(errorSpan);
            injectStatusEl.style.color = '#ff6b6b';
        }
    };




    runEnvCheckBtn.addEventListener('click', runEnvCheck);
    scanExtBtn.addEventListener('click', scanExtensions);
    runInjectTestBtn.addEventListener('click', runInjectionTest);

    runIntegrityCheckBtn.addEventListener('click', async () => {
        const clearElement = (el) => {
            while (el.firstChild) {
                el.removeChild(el.firstChild);
            }
        };

        const createText = (text, color = null) => {
            const span = document.createElement('span');
            span.textContent = text;
            if (color) span.style.color = color;
            return span;
        };

        clearElement(integrityStatusEl);
        const loadingMsg = createText('Verifying integrity...');
        integrityStatusEl.appendChild(loadingMsg);
        integrityStatusEl.style.color = '#ffd700';

        const result = await verifyIntegrity();

        clearElement(integrityStatusEl);

        if (result.status === 'valid') {
            integrityStatusEl.style.color = '#51cf66';

            const successText = createText('✅ Code Integrity Verified.');
            integrityStatusEl.appendChild(successText);

            const br1 = document.createElement('br');
            integrityStatusEl.appendChild(br1);

            const hashLabel = createText('Hash: ' + result.hash);
            hashLabel.style.fontSize = '10px';
            hashLabel.style.wordBreak = 'break-all';
            hashLabel.style.color = '#6c63ff';
            integrityStatusEl.appendChild(hashLabel);

        } else if (result.status === 'invalid') {
            integrityStatusEl.style.color = '#ff6b6b';

            const failText = createText('❌ Code Tampering Detected!');
            integrityStatusEl.appendChild(failText);

            const br1 = document.createElement('br');
            integrityStatusEl.appendChild(br1);

            const expectedLabel = createText('Expected: ' + result.expected);
            expectedLabel.style.fontSize = '10px';
            expectedLabel.style.wordBreak = 'break-all';
            expectedLabel.style.color = '#ff6b6b';
            integrityStatusEl.appendChild(expectedLabel);

            const br2 = document.createElement('br');
            integrityStatusEl.appendChild(br2);

            const actualLabel = createText('Actual: ' + result.actual);
            actualLabel.style.fontSize = '10px';
            actualLabel.style.wordBreak = 'break-all';
            actualLabel.style.color = '#ff6b6b';
            integrityStatusEl.appendChild(actualLabel);

        } else {
            integrityStatusEl.style.color = '#ff6b6b';

            const errorText = createText('❌ Error: ' + result.message);
            integrityStatusEl.appendChild(errorText);
        }
    });




    const verifyIntegrity = async () => {
        const htmlUrl = browser.runtime.getURL('popup.html');
        const jsUrl = browser.runtime.getURL('popup.js');
        
        try {
            const htmlRes = await fetch(htmlUrl);
            const htmlText = await htmlRes.text();
            
            const hashMatch = htmlText.match(/EXPECTED_HASH:\s*([a-f0-9]{64})/i);
            if (!hashMatch) {
                return { status: 'error', message: 'No hash found in popup.html. Add "EXPECTED_HASH: <hash>" in a comment.' };
            }
            const expectedHash = hashMatch[1].toLowerCase();
            
            const jsRes = await fetch(jsUrl);
            const jsText = await jsRes.text();
            
            const encoder = new TextEncoder();
            const data = encoder.encode(jsText);
            const hashBuffer = await crypto.subtle.digest('SHA-256', data);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            const calculatedHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
            
            if (calculatedHash === expectedHash) {
                return { status: 'valid', hash: calculatedHash };
            } else {
                return { status: 'invalid', expected: expectedHash, actual: calculatedHash };
            }
        } catch (e) {
            return { status: 'error', message: e.message };
        }
    };



        const loadCustomReplies = () => {
        const saved = localStorage.getItem('lumoCustomReplies');
        const replies = saved ? JSON.parse(saved) : [];
        
        if (replies.length === 0) {
            while (suggestionListEl.firstChild) {
                suggestionListEl.removeChild(suggestionListEl.firstChild);
            }
            const emptyMsg = document.createElement('div');
            emptyMsg.className = 'loading-list';
            emptyMsg.style.color = '#a0a0b0';
            emptyMsg.textContent = 'No custom replies saved yet.';
            suggestionListEl.appendChild(emptyMsg);
            return;
        }

        renderSuggestions(replies);
    };



        const saveCustomReply = (text) => {
        const saved = localStorage.getItem('lumoCustomReplies');
        const replies = saved ? JSON.parse(saved) : [];
        if (!replies.includes(text)) {
            replies.push(text);
            localStorage.setItem('lumoCustomReplies', JSON.stringify(replies));
        }
    };


    const deleteCustomReply = (text) => {
        const saved = localStorage.getItem('lumoCustomReplies');
        const replies = saved ? JSON.parse(saved) : [];
        const filtered = replies.filter(r => r !== text);
        localStorage.setItem('lumoCustomReplies', JSON.stringify(filtered));
        loadCustomReplies();
    };

    const createSuggestions = (messages) => {
        const lastMsg = messages[messages.length - 1];
        const text = lastMsg.text.toLowerCase();
        const pool = [];

        if (lastMsg.role === 'assistant') {
            if (text.includes('code') || text.includes('function') || text.includes('script')) {
                pool.push("Can you explain how this code works?");
                pool.push("Can you optimize this code for performance?");
                pool.push("Are there any security vulnerabilities in this code?");
                pool.push("Can you rewrite this in a different language?");
                pool.push("What design patterns apply here?");
                pool.push("Can you add error handling to this?");
            } else if (text.includes('error') || text.includes('bug') || text.includes('issue')) {
                pool.push("How can I fix this error?");
                pool.push("Can you provide a step-by-step debugging guide?");
                pool.push("What are common causes for this issue?");
                pool.push("Is this a known issue with a workaround?");
                pool.push("Can you write a test to prevent this?");
            } else if (text.includes('list') || text.includes('steps') || text.includes('guide')) {
                pool.push("Can you summarize the key points?");
                pool.push("Can you give me a concrete example?");
                pool.push("What should I do next?");
                pool.push("Which step is the most important?");
                pool.push("Can you simplify this process?");
            } else {
                pool.push("Can you elaborate on that?");
                pool.push("Can you provide more details?");
                pool.push("What are the pros and cons of this approach?");
                pool.push("Can you give me a real-world example?");
                pool.push("How would you improve this?");
                pool.push("What's the alternative to this?");
                pool.push("Can you break this down further?");
            }
        } else {
            pool.push("Can you help me with this?");
            pool.push("What do you think about this?");
            pool.push("Can you explain this concept?");
            pool.push("Can you review my approach?");
            pool.push("What am I missing here?");
        }

        const shuffled = pool.sort(() => Math.random() - 0.5);
        return shuffled.slice(0, 3);
    };

         const renderSuggestions = (suggestions) => {
        while (suggestionListEl.firstChild) {
            suggestionListEl.removeChild(suggestionListEl.firstChild);
        }
        
        if (!suggestions || suggestions.length === 0) {
            const emptyMsg = document.createElement('div');
            emptyMsg.className = 'loading-list';
            emptyMsg.style.color = '#a0a0b0';
            emptyMsg.textContent = 'No suggestions found.';
            suggestionListEl.appendChild(emptyMsg);
            return;
        }

        suggestions.forEach(suggestion => {
            const chip = document.createElement('div');
            chip.style.cssText = 'padding: 10px 15px; background: #16213e; border: 1px solid #3a3a5a; border-radius: 6px; cursor: pointer; color: #e0e0e0; font-size: 12px; transition: background 0.2s; display: flex; justify-content: space-between; align-items: center;';
            
            const textSpan = document.createElement('span');
            textSpan.textContent = suggestion; // Safe: no HTML parsing
            textSpan.style.flex = '1';
            textSpan.style.marginRight = '10px';
            
            const deleteBtn = document.createElement('span');
            deleteBtn.textContent = '🗑️'; // Safe: plain text
            deleteBtn.style.cssText = 'cursor: pointer; font-size: 16px; padding: 0 5px; opacity: 0.7; transition: opacity 0.2s;';
            deleteBtn.title = 'Delete this reply';
            
            chip.addEventListener('mouseenter', () => chip.style.background = '#2a2a4a');
            chip.addEventListener('mouseleave', () => chip.style.background = '#16213e');
            
            deleteBtn.addEventListener('mouseenter', () => deleteBtn.style.opacity = '1');
            deleteBtn.addEventListener('mouseleave', () => deleteBtn.style.opacity = '0.7');
            
            chip.addEventListener('click', (e) => {
                if (e.target === deleteBtn) return;
                fillInputBox(suggestion);
            });
            
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteCustomReply(suggestion);
            });

            chip.appendChild(textSpan);
            chip.appendChild(deleteBtn);
            suggestionListEl.appendChild(chip);
        });
    };

    const fillInputBox = async (text) => {
        const script = `(function(){
            const input = document.querySelector('textarea[placeholder*="Type a message"], textarea[placeholder*="Ask"], textarea');
            if (input) {
                input.value = "${text.replace(/"/g, '\\"')}";
                input.dispatchEvent(new Event('input', { bubbles: true }));
                input.dispatchEvent(new Event('change', { bubbles: true }));
                return true;
            }
            return false;
        })();`;

        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            const result = await browser.tabs.executeScript(tab.id, { code: script });

            if (result && result[0] === true) {
                const autoSend = autoSendCheck.checked;

                if (autoSend) {
                    const sendScript = `(function(){
                        const input = document.querySelector('textarea[placeholder*="Type a message"], textarea[placeholder*="Ask"], textarea');
                        if (input) {
                            const imgBtn = document.querySelector('img[src*="lumo-arrow"]');
                            if (imgBtn) { imgBtn.click(); return true; }
                            const imgBtnAlt = document.querySelector('img[alt*="Start generating"]');
                            if (imgBtnAlt) { imgBtnAlt.click(); return true; }
                            const form = input.closest('form');
                            const btn = form ? form.querySelector('button[type="submit"]') : null;
                            if (btn) { btn.click(); return true; }
                            const allBtns = document.querySelectorAll('button');
                            for (let b of allBtns) {
                                if ((b.getAttribute('aria-label') === 'Send') || b.textContent.trim() === 'Send') { b.click(); return true; }
                            }
                        }
                        return false;
                    })();`;
                    await browser.tabs.executeScript(tab.id, { code: sendScript });
                }

                const toast = document.createElement('div');
                toast.textContent = autoSend ? '✅ Sent!' : '✅ Filled! Switch to Lumo tab.';
                toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#2b8a3e;color:#fff;padding:10px 20px;border-radius:6px;font-size:12px;z-index:99999;box-shadow:0 4px 12px rgba(0,0,0,0.4);opacity:0;transition:opacity 0.3s;';
                document.body.appendChild(toast);
                setTimeout(() => toast.style.opacity = '1', 10);
                setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 2500);

                smartReplyModal.classList.remove('active');
                smartReplyModal.classList.add('hidden');
            } else {
                const toast = document.createElement('div');
                toast.textContent = '❌ Could not find input box.';
                toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#e03131;color:#fff;padding:10px 20px;border-radius:6px;font-size:12px;z-index:99999;box-shadow:0 4px 12px rgba(0,0,0,0.4);opacity:0;transition:opacity 0.3s;';
                document.body.appendChild(toast);
                setTimeout(() => toast.style.opacity = '1', 10);
                setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 2500);
            }
        } catch (err) {
            const toast = document.createElement('div');
            toast.textContent = '❌ Error: ' + err.message;
            toast.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#e03131;color:#fff;padding:10px 20px;border-radius:6px;font-size:12px;z-index:99999;box-shadow:0 4px 12px rgba(0,0,0,0.4);opacity:0;transition:opacity 0.3s;';
            document.body.appendChild(toast);
            setTimeout(() => toast.style.opacity = '1', 10);
            setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 2500);
        }
    };

        const generateSmartSuggestions = async () => {
        const createMessage = (text, color) => {
            const div = document.createElement('div');
            div.className = 'loading-list';
            div.style.color = color;
            div.textContent = text;
            return div;
        };

        while (suggestionListEl.firstChild) {
            suggestionListEl.removeChild(suggestionListEl.firstChild);
        }

        const script = `(function(){const messages=[];const selectors=['.assistant-msg-container, .user-msg-container','[class*="msg-container"]','.message-container','article'];let containers=[];for(let sel of selectors){const found=document.querySelectorAll(sel);if(found.length>0){containers=Array.from(found);break;}}if(containers.length===0){return{error:'No message containers found'}}const lastFew=containers.slice(-5);lastFew.forEach(container=>{let text='';let role='unknown';if(container.classList.contains('user-msg-container')||container.classList.contains('user')){role='user'}else if(container.classList.contains('assistant-msg-container')||container.classList.contains('assistant')||container.classList.contains('bot')){role='assistant'}const textSelectors=['.whitespace-pre-line','.progressive-markdown-content','[class*="content"]','p','div'];for(let tSel of textSelectors){const textEl=container.querySelector(tSel);if(textEl&&textEl.textContent.trim().length>10){text=textEl.textContent.trim();break}}if(text){messages.push({role:role,text:text.substring(0,300)})}});return{messages:messages}})();`;
        
        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            if (!tab.url.includes('lumo.proton.me')) {
                suggestionListEl.appendChild(createMessage('Please open a Lumo chat page first.', '#ff6b6b'));
                return;
            }
            const result = await browser.tabs.executeScript(tab.id, { code: script });
            if (result && result[0]) {
                const data = result[0];
                if (data.error) {
                    suggestionListEl.appendChild(createMessage(data.error, '#ff6b6b'));
                    return;
                }
                if (!data.messages || data.messages.length === 0) {
                    suggestionListEl.appendChild(createMessage('No messages found.', '#ff6b6b'));
                    return;
                }
                const suggestions = createSuggestions(data.messages);
                renderSuggestions(suggestions);
            } else {
                suggestionListEl.appendChild(createMessage('Failed to execute script.', '#ff6b6b'));
            }
        } catch (err) {
            console.error('Smart Reply Error:', err);
            suggestionListEl.appendChild(createMessage('Error: ' + err.message, '#ff6b6b'));
        }
    };



         if (smartReplyBtn && smartReplyModal) {
        smartReplyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            smartReplyModal.classList.remove('hidden');
            smartReplyModal.classList.add('active');
            generateSmartSuggestions(); 
        });

        if (closeSmartReplyBtn) {
            closeSmartReplyBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                smartReplyModal.classList.remove('active');
                smartReplyModal.classList.add('hidden');
            });
        }

        smartReplyModal.addEventListener('click', (e) => {
            if (e.target === smartReplyModal) {
                e.stopPropagation();
                smartReplyModal.classList.remove('active');
                smartReplyModal.classList.add('hidden');
            }
        });

        
        const hardcodedBtn = document.getElementById('hardcodedBtn');
        if (hardcodedBtn) {
            hardcodedBtn.addEventListener('click', () => {
                generateSmartSuggestions();
            });
        }


        const customBtn = document.getElementById('customBtn');
        if (customBtn) {
        customBtn.addEventListener('click', () => {
            loadCustomReplies();
        });
        } else {
        console.error('Custom button NOT found! Check HTML ID.');
        }


        if (autoSendCheck) {
            autoSendCheck.addEventListener('change', () => {});
        }

        if (customReplyInput && addCustomReplyBtn) {
            addCustomReplyBtn.addEventListener('click', () => {
                const text = customReplyInput.value.trim();
                if (text) {
                    saveCustomReply(text);
                    customReplyInput.value = '';
                    loadCustomReplies(); // Switch view to Custom to show new reply
                }
            });

            customReplyInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    addCustomReplyBtn.click();
                }
            });
        }
    }



    const extractImageBtn = document.getElementById('extractImageBtn');
    const imageExtractModal = document.getElementById('imageExtractModal');
    const closeImageModalBtn = document.getElementById('closeImageModalBtn');
    const imageListEl = document.getElementById('imageList');
    const imageCountEl = document.getElementById('imageCount');
    const selectAllImageBtn = document.getElementById('selectAllImageBtn');
    const deselectAllImageBtn = document.getElementById('deselectAllImageBtn');
    const exportImageHtmlBtn = document.getElementById('exportImageHtmlBtn');
    const exportImageZipBtn = document.getElementById('exportImageZipBtn');
    let extractedImages = [];
    const exportMemoryBtn = document.getElementById('exportMemoryBtn');
    const exportThinkingBtn = document.getElementById('exportThinkingBtn');
    const thinkingExtractModal = document.getElementById('thinkingExtractModal');
    const closeThinkingModalBtn = document.getElementById('closeThinkingModalBtn');
    const thinkingListEl = document.getElementById('thinkingList');
    const thinkingCountEl = document.getElementById('thinkingCount');
    const selectAllThinkingBtn = document.getElementById('selectAllThinkingBtn');
    const deselectAllThinkingBtn = document.getElementById('deselectAllThinkingBtn');
    const exportThinkingHtmlBtn = document.getElementById('exportThinkingHtmlBtn');
    const exportThinkingTxtBtn = document.getElementById('exportThinkingTxtBtn');
    let extractedThinking = [];

    const dataUrlToBlob = (dataUrl) => {
        const parts = dataUrl.split(',');
        const mime = parts[0].match(/:(.*?);/)[1];
        const bytes = atob(parts[1]);
        const arr = new Uint8Array(bytes.length);
        for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i);
        return new Blob([arr], { type: mime });
    };

    const getImageExtension = (dataUrl) => {
        const match = dataUrl.match(/^data:image\/(\w+);/);
        return match ? match[1] : 'png';
    };

    const scanImages = async () => {
        extractImageBtn.disabled = true;
        extractImageBtn.classList.add('loading');
        const script = `
            (function() {
                const images = [];
                const imgEls = document.querySelectorAll('.inline-image-card img, img[alt="Generated image"]');
                imgEls.forEach(function(img) {
                    try {
                        var canvas = document.createElement('canvas');
                        canvas.width = img.naturalWidth;
                        canvas.height = img.naturalHeight;
                        if (canvas.width > 0 && canvas.height > 0) {
                            canvas.getContext('2d').drawImage(img, 0, 0);
                            images.push({
                                src: canvas.toDataURL('image/png'),
                                alt: img.alt || 'Generated image'
                            });
                        }
                    } catch (e) {}
                });
                return images;
            })();
        `;
        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            const result = await browser.tabs.executeScript(tab.id, { code: script });
            if (result && result[0]) {
                extractedImages = result[0];
                renderImageList();
                imageExtractModal.classList.remove('hidden');
                imageExtractModal.classList.add('active');
            } else {
                setStatus('No images found.', 'error');
            }
        } catch (err) {
            setStatus('Error scanning images: ' + err.message, 'error');
        } finally {
            extractImageBtn.disabled = false;
            extractImageBtn.classList.remove('loading');
        }
    };

    const renderImageList = () => {
        while (imageListEl.firstChild) {
            imageListEl.removeChild(imageListEl.firstChild);
        }
        imageCountEl.textContent = extractedImages.length;
        if (extractedImages.length === 0) {
            const emptyMsg = document.createElement('div');
            emptyMsg.textContent = 'No images found.';
            emptyMsg.style.cssText = 'color: #a0a0b0; padding: 20px; text-align: center; width: 100%;';
            imageListEl.appendChild(emptyMsg);
            return;
        }
        extractedImages.forEach((item, idx) => {
            const card = document.createElement('div');
            card.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;border:1px solid #2a2a4a;border-radius:8px;background:#1a1a3e;cursor:pointer;transition:border-color 0.2s;width:calc(50% - 10px);min-width:150px;position:relative;';
            card.dataset.index = idx;
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = true;
            checkbox.dataset.index = idx;
            checkbox.style.cssText = 'position:absolute;top:8px;left:8px;z-index:2;width:18px;height:18px;accent-color:#f06595;cursor:pointer;';
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = item.alt;
            img.style.cssText = 'width:100%;max-height:180px;object-fit:contain;border-radius:4px;background:#0d0d2b;';
            const label = document.createElement('div');
            label.style.cssText = 'font-size:11px;color:#a0a0b0;text-align:center;word-break:break-all;';
            label.textContent = item.alt;
            card.appendChild(checkbox);
            card.appendChild(img);
            card.appendChild(label);
            card.addEventListener('click', (e) => {
                if (e.target === checkbox) return;
                checkbox.checked = !checkbox.checked;
            });
            checkbox.addEventListener('change', (e) => e.stopPropagation());
            imageListEl.appendChild(card);
        });
    };

    const getSelectedImages = () => {
        return extractedImages.filter((_, i) => {
            const cb = imageListEl.querySelectorAll('input[type="checkbox"]')[i];
            return cb && cb.checked;
        });
    };

    extractImageBtn.addEventListener('click', scanImages);

    closeImageModalBtn.addEventListener('click', () => {
        imageExtractModal.classList.remove('active');
        imageExtractModal.classList.add('hidden');
    });

    imageExtractModal.addEventListener('click', (e) => {
        if (e.target === imageExtractModal) {
            imageExtractModal.classList.remove('active');
            imageExtractModal.classList.add('hidden');
        }
    });

    selectAllImageBtn.addEventListener('click', () => {
        imageListEl.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = true);
    });

    deselectAllImageBtn.addEventListener('click', () => {
        imageListEl.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    });

    exportImageHtmlBtn.addEventListener('click', async () => {
        const selected = getSelectedImages();
        if (selected.length === 0) { setStatus('Select at least one image.', 'error'); return; }
        const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
        const titlePart = await getTitlePart(tab, 'lumo-images');
        const timestamp = new Date().toISOString().slice(0, 10);
        let html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Extracted Images</title><style>body{font-family:sans-serif;max-width:1000px;margin:2rem auto;padding:0 1rem;background:#1a1a2e;color:#e0e0e0}.gallery{display:flex;flex-wrap:wrap;gap:20px;justify-content:center}.card{background:#16213e;border-radius:12px;padding:12px;border:1px solid #2a2a4a;max-width:400px}.card img{width:100%;border-radius:8px;display:block}.card .label{font-size:12px;color:#a0a0b0;margin-top:8px;text-align:center}h1{text-align:center;color:#f06595}</style></head><body><h1>Extracted Images</h1><div class="gallery">';
        selected.forEach(img => {
            const safeAlt = img.alt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            html += '<div class="card"><img src="' + img.src + '" alt="' + safeAlt + '" /><div class="label">' + safeAlt + '</div></div>';
        });
        html += '</div></body></html>';
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = titlePart + '-' + timestamp + '.html';
        a.click();
        URL.revokeObjectURL(url);
        setStatus('Exported ' + selected.length + ' images!', 'success');
        imageExtractModal.classList.remove('active');
        imageExtractModal.classList.add('hidden');
    });

    exportImageZipBtn.addEventListener('click', async () => {
        const selected = getSelectedImages();
        if (selected.length === 0) { setStatus('Select at least one image.', 'error'); return; }
        const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
        const titlePart = await getTitlePart(tab, 'lumo-image');
        let done = 0;
        selected.forEach((img, i) => {
            setTimeout(() => {
                const ext = getImageExtension(img.src);
                const blob = dataUrlToBlob(img.src);
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = titlePart + '-' + (i + 1) + '.' + ext;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                done++;
                if (done === selected.length) {
                    setStatus('Downloaded ' + selected.length + ' images!', 'success');
                    imageExtractModal.classList.remove('active');
                    imageExtractModal.classList.add('hidden');
                }
            }, i * 300);
        });
    });

    const scanMemory = async () => {
        exportMemoryBtn.disabled = true;
        exportMemoryBtn.classList.add('loading');
        const script = `
            (function() {
                function openSidebar() {
                    var settingsBtn = document.querySelector('button.sidebar-item[aria-label="Settings"]');
                    if (settingsBtn) return Promise.resolve();
                    var toggleBtn = document.querySelector('button span.sr-only');
                    if (!toggleBtn) return Promise.reject('Sidebar toggle button not found');
                    var btn = toggleBtn.closest('button');
                    btn.click();
                    return new Promise(function(r) { setTimeout(r, 500); });
                }
                function wait(ms) {
                    return new Promise(function(r) { setTimeout(r, ms); });
                }
                return openSidebar().then(function() {
                    var settingsBtn = document.querySelector('button.sidebar-item[aria-label="Settings"]');
                    if (!settingsBtn) throw new Error('Settings button not found after opening sidebar');
                    settingsBtn.click();
                    return wait(500);
                }).then(function() {
                    var memoryBtns = document.querySelectorAll('button span.text-ellipsis');
                    var memoryBtn = null;
                    memoryBtns.forEach(function(span) {
                        if (span.textContent.trim() === 'Memory') {
                            memoryBtn = span.closest('button');
                        }
                    });
                    if (!memoryBtn) return { error: 'Memory button not found' };
                    memoryBtn.click();
                    return wait(800);
                }).then(function() {
                    var items = document.querySelectorAll('li.memory-panel-list-item');
                    var memories = [];
                    items.forEach(function(item) {
                        var pEl = item.querySelector('p');
                        var timeEl = item.querySelector('time');
                        var sourceEl = item.querySelector('.memory-panel-source-pill');
                        var content = pEl ? pEl.textContent.trim() : '';
                        var datetime = timeEl ? timeEl.getAttribute('datetime') : '';
                        var source = sourceEl ? sourceEl.textContent.trim() : '';
                        if (content) {
                            memories.push({ content: content, datetime: datetime, source: source });
                        }
                    });
                    var closeBtn = document.querySelector('button.modal-close-button[title="Close"]');
                    if (closeBtn) closeBtn.click();
                    return { memories: memories };
                });
            })().catch(function(err) { return { error: err.message || String(err) }; });
        `;
        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            if (!tab.url.includes('lumo.proton.me')) {
                setStatus('Please open a Lumo chat page first.', 'error');
                exportMemoryBtn.disabled = false;
                exportMemoryBtn.classList.remove('loading');
                return;
            }
            const titlePart = await getTitlePart(tab, 'lumo-memory-export');
            const timestamp = new Date().toISOString().slice(0, 10);
            const result = await browser.tabs.executeScript(tab.id, { code: script });
            if (result && result[0]) {
                const data = result[0];
                if (data.error) {
                    setStatus(data.error, 'error');
                    exportMemoryBtn.disabled = false;
                    exportMemoryBtn.classList.remove('loading');
                    return;
                }
                const memories = data.memories;
                if (memories.length === 0) {
                    setStatus('No memories found.', 'error');
                    exportMemoryBtn.disabled = false;
                    exportMemoryBtn.classList.remove('loading');
                    return;
                }
                const exportData = {
                    exportedAt: new Date().toISOString(),
                    totalMemories: memories.length,
                    memories: memories
                };
                const json = JSON.stringify(exportData, null, 2);
                const blob = new Blob([json], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = titlePart + '-' + timestamp + '.json';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                setStatus('Exported ' + memories.length + ' memories!', 'success');
            } else {
                setStatus('No result from page.', 'error');
            }
        } catch (err) {
            setStatus('Error scanning memories: ' + err.message, 'error');
        } finally {
            exportMemoryBtn.disabled = false;
            exportMemoryBtn.classList.remove('loading');
        }
    };

    exportMemoryBtn.addEventListener('click', scanMemory);

    const scanThinking = async () => {
        exportThinkingBtn.disabled = true;
        exportThinkingBtn.classList.add('loading');
        const script = `
            (function() {
                const thinkings = [];
                const selectors = [
                    '.thinking-step-body',
                    '[class*="thinking"]',
                    '[class*="reasoning"]',
                    '[data-thinking]',
                    '.inner-thought',
                    '.thought-process'
                ];
                
                let containers = [];
                for (let sel of selectors) {
                    const found = document.querySelectorAll(sel);
                    if (found.length > 0) {
                        containers = Array.from(found);
                        break;
                    }
                }

                if (containers.length === 0) {
                    return [];
                }

                containers.forEach((container, index) => {
                    try {
                        const outerHtml = container.outerHTML;
                        const innerText = container.innerText || container.textContent;
                        
                        if (outerHtml && innerText.trim().length > 0) {
                            thinkings.push({
                                index: index + 1,
                                html: outerHtml,
                                text: innerText.trim(),
                                preview: innerText.substring(0, 80) + (innerText.length > 80 ? '...' : '')
                            });
                        }
                    } catch (e) {
                        console.error('Error extracting thinking:', e);
                    }
                });
                
                return thinkings;
            })();
        `;
        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            if (!tab.url.includes('lumo.proton.me')) {
                setStatus('Please open a Lumo chat page first.', 'error');
                exportThinkingBtn.disabled = false;
                exportThinkingBtn.classList.remove('loading');
                return;
            }
            const result = await browser.tabs.executeScript(tab.id, { code: script });
            if (result && result[0]) {
                extractedThinking = result[0];
                renderThinkingList();
                thinkingExtractModal.classList.remove('hidden');
                thinkingExtractModal.classList.add('active');
            } else {
                setStatus('No thinking steps found.', 'error');
            }
        } catch (err) {
            setStatus('Error scanning thinking: ' + err.message, 'error');
        } finally {
            exportThinkingBtn.disabled = false;
            exportThinkingBtn.classList.remove('loading');
        }
    };

    const renderThinkingList = () => {
        while (thinkingListEl.firstChild) {
            thinkingListEl.removeChild(thinkingListEl.firstChild);
        }
        thinkingCountEl.textContent = extractedThinking.length;
        
        if (extractedThinking.length === 0) {
            const emptyMsg = document.createElement('div');
            emptyMsg.textContent = 'No thinking steps found.';
            emptyMsg.style.cssText = 'color: #a0a0b0; padding: 20px; text-align: center; width: 100%;';
            thinkingListEl.appendChild(emptyMsg);
            return;
        }

        extractedThinking.forEach((item, idx) => {
            const row = document.createElement('div');
            row.className = 'list-item';
            row.style.cssText = 'border-bottom: 1px solid #2a2a4a; padding: 10px; cursor: pointer;';
            row.dataset.index = idx;
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = true;
            checkbox.style.cssText = 'margin-right: 10px; accent-color: #4dabf7; cursor: pointer;';
            
            const content = document.createElement('div');
            content.style.cssText = 'flex: 1; overflow: hidden;';
            
            const preview = document.createElement('div');
            preview.style.cssText = 'font-size: 12px; color: #c8c8e0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;';
            preview.textContent = item.preview;
            
            content.appendChild(preview);
            row.appendChild(checkbox);
            row.appendChild(content);

            row.addEventListener('click', (e) => {
                if (e.target === checkbox) return;
                checkbox.checked = !checkbox.checked;
            });
            
            checkbox.addEventListener('change', (e) => e.stopPropagation());

            if (tooltipCheck.checked) {
                row.addEventListener('mouseenter', () => {
                    clearTimeout(tooltipTimeout);
                    floatingTooltip.innerHTML = '';
                    
                    const header = document.createElement('div');
                    header.className = 'tooltip-header';
                    header.textContent = `Thinking #${idx + 1}`;
                    floatingTooltip.appendChild(header);
                    
                    const tooltipContent = document.createElement('div');
                    tooltipContent.className = 'tooltip-content';
                    tooltipContent.style.cssText = 'max-height: 300px; overflow-y: auto; font-size: 11px; white-space: pre-wrap; background: #0d0d2b; padding: 10px; border-radius: 4px;';
                    tooltipContent.textContent = item.text;
                    floatingTooltip.appendChild(tooltipContent);
                    
                    header.addEventListener('mousedown', (e) => {
                        isDraggingTooltip = true;
                        currentTooltipHeader = header;
                        dragStartX = e.clientX;
                        dragStartY = e.clientY;
                        dragInitialLeft = floatingTooltip.offsetLeft;
                        dragInitialTop = floatingTooltip.offsetTop;
                        floatingTooltip.style.cursor = 'grabbing';
                        e.preventDefault();
                    });
                    
                    const rect = row.getBoundingClientRect();
                    let top = rect.bottom + 5;
                    let left = rect.left + 30;
                    if (left + 340 > window.innerWidth) left = window.innerWidth - 350;
                    if (left < 5) left = 5;
                    if (top + 400 > window.innerHeight) top = rect.top - 410;
                    if (top < 5) top = 5;
                    
                    floatingTooltip.style.top = `${top}px`;
                    floatingTooltip.style.left = `${left}px`;
                    floatingTooltip.classList.add('visible');
                });
                
                row.addEventListener('mouseleave', () => {
                    clearTimeout(tooltipTimeout);
                    tooltipTimeout = setTimeout(() => {
                        if (!isMouseOverTooltip) {
                            floatingTooltip.classList.remove('visible');
                            if (isDraggingTooltip) {
                                isDraggingTooltip = false;
                                currentTooltipHeader = null;
                                floatingTooltip.style.cursor = 'grab';
                            }
                        }
                    }, 200);
                });
            }

            thinkingListEl.appendChild(row);
        });
    };

    const getSelectedThinking = () => {
        return extractedThinking.filter((_, i) => {
            const cb = thinkingListEl.querySelectorAll('input[type="checkbox"]')[i];
            return cb && cb.checked;
        });
    };

    exportThinkingBtn.addEventListener('click', scanThinking);

    closeThinkingModalBtn.addEventListener('click', () => {
        thinkingExtractModal.classList.remove('active');
        thinkingExtractModal.classList.add('hidden');
    });

    thinkingExtractModal.addEventListener('click', (e) => {
        if (e.target === thinkingExtractModal) {
            thinkingExtractModal.classList.remove('active');
            thinkingExtractModal.classList.add('hidden');
        }
    });

    selectAllThinkingBtn.addEventListener('click', () => {
        thinkingListEl.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = true);
    });

    deselectAllThinkingBtn.addEventListener('click', () => {
        thinkingListEl.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    });

    exportThinkingHtmlBtn.addEventListener('click', async () => {
        const selected = getSelectedThinking();
        if (selected.length === 0) { 
            setStatus('Select at least one thinking step.', 'error'); 
            return; 
        }
        
        const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
        const titlePart = await getTitlePart(tab, 'lumo-thinking-export');
        const timestamp = new Date().toISOString().slice(0, 10);
        
        let html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Extracted Thinking Steps</title><style>body{font-family:sans-serif;max-width:1000px;margin:2rem auto;padding:0 1rem;background:#1a1a2e;color:#e0e0e0}.thinking-card{background:#16213e;border-radius:12px;padding:16px;border:1px solid #2a2a4a;margin-bottom:16px}.thinking-number{font-size:11px;color:#4dabf7;font-weight:bold;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px}.thinking-content{background:#0d0d2b;border-radius:8px;padding:12px;font-family:monospace;font-size:12px;white-space:pre-wrap;overflow-x:auto;h1{text-align:center;color:#4dabf7}}</style></head><body><h1>Extracted Thinking Steps</h1><p style="text-align:center;color:#a0a0b0">Exported on ${timestamp}</p>`;
        
        selected.forEach((item, i) => {
            html += `<div class="thinking-card"><div class="thinking-number">Thinking Step #${item.index}</div><div class="thinking-content">${item.text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div></div>`;
        });
        
        html += '</body></html>';
        
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${titlePart}-thinking-${timestamp}.html`;
        a.click();
        URL.revokeObjectURL(url);
        
        setStatus(`Exported ${selected.length} thinking steps!`, 'success');
        thinkingExtractModal.classList.remove('active');
        thinkingExtractModal.classList.add('hidden');
    });

    exportThinkingTxtBtn.addEventListener('click', async () => {
        const selected = getSelectedThinking();
        if (selected.length === 0) { 
            setStatus('Select at least one thinking step.', 'error'); 
            return; 
        }
        
        const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
        const titlePart = await getTitlePart(tab, 'lumo-thinking-export');
        const timestamp = new Date().toISOString().slice(0, 10);
        
        let txt = `EXTRACTED THINKING STEPS\n`;
        txt += `Exported: ${timestamp}\n`;
        txt += `Total: ${selected.length} step(s)\n`;
        txt += `${'='.repeat(60)}\n\n`;
        
        selected.forEach((item, i) => {
            txt += `--- Thinking Step #${item.index} ---\n\n`;
            txt += `${item.text}\n\n`;
            txt += `${'─'.repeat(60)}\n\n`;
        });
        
        const blob = new Blob([txt], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${titlePart}-thinking-${timestamp}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        
        setStatus(`Exported ${selected.length} thinking steps!`, 'success');
        thinkingExtractModal.classList.remove('active');
        thinkingExtractModal.classList.add('hidden');
    });

    const limitsBtn = document.getElementById('limitsBtn');
    const limitsDisplay = document.getElementById('limitsDisplay');

    const formatAge = (iso) => {
        if (!iso) return '';
        const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
        if (mins < 1) return 'just now';
        if (mins < 60) return mins + ' min ago';
        const hrs = Math.round(mins / 60);
        if (hrs < 24) return hrs + ' h ago';
        return Math.round(hrs / 24) + ' d ago';
    };

    const renderLimits = (limits) => {
        while (limitsDisplay.firstChild) {
            limitsDisplay.removeChild(limitsDisplay.firstChild);
        }
        if (!limits) return;

        const row = document.createElement('div');
        row.style.cssText = 'display:flex;justify-content:space-between;gap:8px;padding:6px 10px;background:#16213e;border:1px solid #2a2a4a;border-radius:6px;font-size:12px;';

        const makeCell = (label, value) => {
            const cell = document.createElement('span');
            cell.textContent = label + ': ';
            const strong = document.createElement('strong');
            strong.textContent = value;
            cell.appendChild(strong);
            return cell;
        };

        const hasAny = limits.lite != null || limits.max != null || limits.images != null;
        if (hasAny) {
            if (limits.lite != null) row.appendChild(makeCell('Lite', limits.lite));
            if (limits.max != null) row.appendChild(makeCell('Max', limits.max));
            if (limits.images != null) row.appendChild(makeCell('Images', limits.images));
        } else {
            const span = document.createElement('span');
            span.textContent = JSON.stringify(limits);
            span.style.wordBreak = 'break-all';
            row.appendChild(span);
        }

        const age = document.createElement('span');
        age.textContent = formatAge(limits.capturedAt);
        age.style.cssText = 'color:#6c757d;font-size:10px;';
        row.appendChild(age);

        limitsDisplay.appendChild(row);
    };

    limitsBtn.addEventListener('click', async () => {
        limitsBtn.disabled = true;
        limitsBtn.classList.add('loading');
        limitsDisplay.style.color = '#ffd700';

        const SEND_PING_SCRIPT = `
            (function() {
                const composer = document.querySelector('textarea')
                    || document.querySelector('[contenteditable="true"]');
                if (!composer) return { error: 'Composer not found. Open a chat first.' };

                if (composer.tagName === 'TEXTAREA') {
                    const proto = Object.getPrototypeOf(composer);
                    const desc = proto && Object.getOwnPropertyDescriptor(proto, 'value');
                    if (desc && desc.set) desc.set.call(composer, 'ping');
                    else composer.value = 'ping';
                    composer.dispatchEvent(new Event('input', { bubbles: true }));
                } else {
                    composer.textContent = 'ping';
                    composer.dispatchEvent(new InputEvent('input', { bubbles: true }));
                }

                return new Promise((resolve) => {
                    setTimeout(() => {
                        composer.dispatchEvent(new KeyboardEvent('keydown', {
                            key: 'Enter', code: 'Enter', bubbles: true
                        }));

                        setTimeout(() => {
                            const btns = document.querySelectorAll('button');
                            for (const b of btns) {
                                const al = b.getAttribute('aria-label') || '';
                                if (/send/i.test(al)) { b.click(); break; }
                            }
                            resolve({ ok: true });
                        }, 600);
                    }, 400);
                });
            })();
        `;

        try {
            const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
            if (!tab.url.includes('lumo.proton.me')) {
                limitsDisplay.textContent = 'Please open a Lumo chat page first.';
                limitsDisplay.style.color = '#ff6b6b';
                return;
            }

            const need = { origins: ['https://lumo.proton.me/*'] };
            const granted = await browser.permissions.contains(need).catch(() => false);
            if (!granted) {
                const ok = await browser.permissions.request(need).catch(() => false);
                if (!ok) {
                    limitsDisplay.textContent = 'Permission to read lumo.proton.me traffic was denied. Grant it in about:addons → Permissions, or reinstall the extension.';
                    limitsDisplay.style.color = '#ff6b6b';
                    return;
                }
                setStatus('Network permission granted!', 'success');
            }

            const stored = await browser.storage.local.get('lumoLimits');
            const cached = stored && stored.lumoLimits;
            const prevStamp = cached ? cached.capturedAt : null;
            renderLimits(cached || null);

            limitsDisplay.textContent = 'Sending "ping" to trigger a response...';
            limitsDisplay.style.color = '#ffd700';

            const result = await browser.tabs.executeScript(tab.id, { code: SEND_PING_SCRIPT });
            const sent = result && result[0];

            if (!sent || sent.error) {
                limitsDisplay.textContent = 'Could not send: ' + ((sent && sent.error) || 'unknown error');
                limitsDisplay.style.color = '#ff6b6b';
                return;
            }

            limitsDisplay.textContent = 'Waiting for Lumo\'s response to finish...';
            const deadline = Date.now() + 120000;
            while (Date.now() < deadline) {
                await new Promise((r) => setTimeout(r, 1500));
                const check = await browser.storage.local.get('lumoLimits');
                const fresh = check && check.lumoLimits;
                if (fresh && fresh.capturedAt !== prevStamp) {
                    renderLimits(fresh);
                    limitsDisplay.style.color = '#51cf66';
                    setStatus('Limits captured!', 'success');
                    return;
                }
            }

            if (cached) {
                renderLimits(cached);
                limitsDisplay.style.color = '';
            }
            limitsDisplay.textContent = 'Timed out waiting for limits. The response may still be streaming — try checking again, or the limits field may be absent from this endpoint.';
            limitsDisplay.style.color = '#ffd700';
        } catch (err) {
            limitsDisplay.textContent = 'Error: ' + err.message;
            limitsDisplay.style.color = '#ff6b6b';
        } finally {
            limitsBtn.disabled = false;
            limitsBtn.classList.remove('loading');
        }
    });

    browser.storage.local.get('lumoLimits').then((stored) => {
        if (stored && stored.lumoLimits) {
            renderLimits(stored.lumoLimits);
        }
    }).catch(() => {});

    scanPage();

});
