/* ==========================================================================
   Poppi Social Media Platform — Interactive Controls
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Mark Active Page in Navigation (Top-level, Mega-menu & Mobile Drawer)
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link, .mega-link').forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href.split("?")[0] === currentFile) {
      link.setAttribute('aria-current', 'page');
    }
  });
  if (currentFile === 'marketing-research.html' || currentFile === 'talent-education.html' || currentFile === 'rnd-tech.html') {
    const sectorTrigger = document.querySelector('.nav-trigger[aria-controls="menu-sectors"]');
    if (sectorTrigger) sectorTrigger.setAttribute('aria-current', 'page');
  }

  // 1. Desktop Mega-Menu Dropdowns
  const dropdownTriggers = document.querySelectorAll('.nav-trigger');
  const closeAllMenus = () => {
    dropdownTriggers.forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
      const menuId = btn.getAttribute('aria-controls');
      const menu = document.getElementById(menuId);
      if (menu) menu.hidden = true;
    });
  };

  dropdownTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      closeAllMenus();
      if (!isExpanded) {
        btn.setAttribute('aria-expanded', 'true');
        const menu = document.getElementById(btn.getAttribute('aria-controls'));
        if (menu) menu.hidden = false;
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-dropdown')) {
      closeAllMenus();
    }
  });

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const closeMobileDrawer = (returnFocus = false) => {
    if (mobileMenuBtn && mobileDrawer && !mobileDrawer.hidden) {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
      if (returnFocus) mobileMenuBtn.focus();
    }
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeMenu = document.querySelector('.nav-trigger[aria-expanded="true"]');
      closeAllMenus();
      activeMenu?.focus();
      closeMobileDrawer(true);
    }
  });

  // 2. Mobile Navigation Drawer
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!open));
      mobileDrawer.hidden = open;
    });

    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => closeMobileDrawer(false));
    });
  }

  // Keep the mobile navigation in sync with the desktop breakpoint.
  const desktop = window.matchMedia('(min-width: 1001px)');
  desktop.addEventListener('change', () => {
    closeAllMenus();
    closeMobileDrawer();
  });

  const header = document.querySelector('.site-header');
  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 12);
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const filters = document.querySelector('.filters');
  if (filters) {
    const projects = document.querySelectorAll('[data-category]');
    filters.hidden = false;
    filters.addEventListener('click', (event) => {
      const option = event.target.closest('[data-filter]');
      if (!option) return;
      const category = option.dataset.filter;
      for (const button of filters.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button === option));
      }
      for (const project of projects) {
        project.hidden = Boolean(category && project.dataset.category !== category);
      }
    });
  }

  // 3. Hero Quick-Reply Interactive Demo
  const heroReplyForm = document.getElementById('hero-quick-reply');
  const heroReplyFeedback = document.getElementById('hero-reply-feedback');
  if (heroReplyForm && heroReplyFeedback) {
    heroReplyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      heroReplyFeedback.textContent = 'Đã thử trả lời trong bản minh họa.';
    });
  }

  // 4. Platform Workspace Tabs (and Mega-Menu Jump Links)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  const activateTab = (tabName) => {
    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.tabIndex = active ? 0 : -1;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    tabPanels.forEach((panel) => {
      const active = panel.id === `panel-${tabName}`;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  };

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabBtns.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabBtns.length) % tabBtns.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = tabBtns.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        const targetBtn = tabBtns[nextIdx];
        activateTab(targetBtn.dataset.tab);
        targetBtn.focus();
      }
    });
  });

  document.querySelectorAll('[data-tab-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      activateTab(link.dataset.tabJump);
      closeAllMenus();
    });
  });

  if (tabBtns.length) activateTab('publishing');

  // 4b. Interactive 140-char Mobile Hook Checker
  const hookInput = document.getElementById('hook-test-input');
  const hookCounter = document.getElementById('hook-counter');
  const hookPreview = document.getElementById('hook-preview');
  if (hookInput && hookCounter && hookPreview) {
    const updateHookChecker = () => {
      const val = hookInput.value;
      const len = val.length;
      hookCounter.textContent = `${len}/140 ký tự`;
      hookCounter.classList.toggle('is-over', len > 140);
      if (len === 0) {
        hookPreview.textContent = 'Nhập câu mở đầu để kiểm tra phần hiển thị trên điện thoại.';
      } else if (len <= 140) {
        hookPreview.textContent = 'Nằm trong giới hạn minh họa 140 ký tự.';
      } else {
        hookPreview.textContent = `Bị cắt ở ký tự 140: "${val.slice(0, 137)}…" — Xem thêm`;
      }
    };
    hookInput.addEventListener('input', updateHookChecker);
    updateHookChecker();
  }

  // 4c. Agency Client Approval Interactive Demo
  const approvalStatus = document.getElementById('approval-status');
  const btnApproveDemo = document.getElementById('btn-approve-demo');
  const btnReviseDemo = document.getElementById('btn-revise-demo');
  if (approvalStatus && btnApproveDemo && btnReviseDemo) {
    btnApproveDemo.addEventListener('click', () => {
      approvalStatus.textContent = 'Khách đã duyệt · Sẵn sàng lên lịch';
      approvalStatus.classList.remove('is-revise');
      approvalStatus.classList.add('is-approved');
    });
    btnReviseDemo.addEventListener('click', () => {
      approvalStatus.textContent = 'Cần sửa câu mở đầu';
      approvalStatus.classList.remove('is-approved');
      approvalStatus.classList.add('is-revise');
    });
  }

  // 5. Workflow Interactive Steps
  const wfData = {
    draft: {
      badge: 'Bước soạn thảo',
      channels: 'FB · IG · LI',
      title: 'Bản nháp bài viết chiến dịch Tháng 12',
      desc: 'Nội dung đã được kiểm tra độ dài 140 ký tự đầu cho màn hình di động. Hình ảnh tỷ lệ 4:5 sắc nét, sẵn sàng chuyển sang bước duyệt nội bộ.',
      note: '"Đã rút gọn câu mở đầu cho dễ đọc trên điện thoại. Nhờ team thiết kế xuất thêm phiên bản 9:16 cho Reels."'
    },
    approve: {
      badge: 'Bước phê duyệt',
      channels: 'Đã duyệt 2/2',
      title: 'Quản lý & Khách hàng xác nhận 1 chạm',
      desc: 'Mọi chỉnh sửa câu chữ được lưu lịch sử rõ ràng. Không cần chia sẻ mật khẩu fanpage hay gửi file Word qua nhiều nhóm chat.',
      note: '"Đã duyệt nội dung và ảnh bìa. Hẹn lịch tự động đăng vào 19:30 tối nay."'
    },
    publish: {
      badge: 'Đang chạy & Tương tác',
      channels: 'Hộp thư đồng bộ',
      title: 'Tự động lên sóng & gom bình luận về Inbox',
      desc: 'Ngay khi bài viết xuất bản, toàn bộ bình luận và tin nhắn phát sinh được phân chia cho nhân sự trực page xử lý kịp thời.',
      note: '"Đã nhận 14 bình luận mới trong 20 phút đầu · Phân công tự động cho ca trực tối."'
    }
  };

  const wfSteps = document.querySelectorAll('.wf-step');
  const wfBadge = document.getElementById('wf-badge');
  const wfTitle = document.getElementById('wf-stage-title');
  const wfDesc = document.getElementById('wf-stage-desc');
  const wfNote = document.getElementById('wf-stage-note');

  wfSteps.forEach((step) => {
    step.setAttribute('aria-pressed', String(step.classList.contains('is-active')));
    step.addEventListener('click', () => {
      wfSteps.forEach((item) => {
        item.classList.remove('is-active');
        item.setAttribute('aria-pressed', String(item === step));
      });
      step.classList.add('is-active');
      const data = wfData[step.dataset.wf];
      if (data && wfBadge && wfTitle && wfDesc && wfNote) {
        wfBadge.textContent = data.badge;
        document.querySelector('.wf-channel-set').textContent = data.channels;
        wfTitle.textContent = data.title;
        wfDesc.textContent = data.desc;
        wfNote.textContent = data.note;
      }
    });
  });

  // 6. Pricing Billing Toggle (Annual vs Monthly)
  const billingBtns = document.querySelectorAll('.billing-btn');
  const priceNumbers = document.querySelectorAll('.price-number');

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      billingBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      const mode = btn.dataset.billing;
      priceNumbers.forEach((el) => {
        el.textContent = mode === 'monthly' ? el.dataset.monthly : el.dataset.annual;
        const total = el.closest('.price-card').querySelector('.total');
        if (total) {
          const amount = Number(el.dataset.annual.replace(/\D/g, '')) * 12;
          total.textContent = mode === 'monthly' ? 'Thanh toán từng tháng' : 'Tổng ' + amount.toLocaleString('vi-VN') + 'đ/năm';
        }
      });
    });
  });

  // Only non-personal event attributes are exposed to analytics listeners.
  function track(event, attributes) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, page: currentFile, ...attributes });
  }

  document.addEventListener('click', (event) => {
    const action = event.target.closest('.btn, .tiles a, .projects a, .solution-strip a');
    if (action && action.type !== 'submit') {
      track('poppi_cta', { label: action.textContent.trim() });
    }
  });

  const endpoint = window.poppiConfig?.formspreeUrl?.trim() || '';
  const connected = /^https:\/\/formspree\.io\/f\/[a-z0-9_-]+\/?$/i.test(endpoint);
  const params = new URLSearchParams(location.search);
  const sector = params.get('sector');
  const modal = document.querySelector('#demo-modal');
  const titles = { trial: 'Yêu cầu dùng thử', demo: 'Đề nghị xem demo', quote: 'Yêu cầu báo giá' };

  function showRequest(kind, plan = '') {
    const form = modal.querySelector('form');
    if (!form.hasAttribute('aria-busy')) {
      const billing = document.querySelector('.billing-btn.is-active').dataset.billing;
      form.dataset.kind = kind;
      form.dataset.plan = plan;
      form.dataset.billing = kind === 'trial' && plan ? billing : '';
      modal.querySelector('#modal-title').textContent = titles[kind];
      const period = billing === 'annual' ? 'theo năm' : 'theo tháng';
      modal.querySelector('#selection').textContent = plan
        ? 'Gói ' + plan + (form.dataset.billing ? ' · Thanh toán ' + period : '')
        : 'Poppi Social Media';
      if (connected) form.querySelector('[role="status"]').textContent = '';
    }
    modal.showModal();
    modal.scrollTop = 0;
    if (connected) form.elements.namedItem('name').focus({ preventScroll: true });
  }

  if (modal) {
    modal.querySelector('.dismiss').addEventListener('click', () => modal.close());
    document.querySelectorAll('[data-open-demo]').forEach((button) => {
      button.addEventListener('click', () => showRequest(button.dataset.openDemo, button.dataset.plan));
    });
    function openTrial() {
      if (location.hash !== '#trial') return;
      try {
        history.replaceState(history.state, '', location.pathname + location.search);
      } catch (error) {
        if (error.name !== 'SecurityError') throw error;
      }
      showRequest('trial');
    }
    window.addEventListener('hashchange', openTrial);
    openTrial();
  }

  const compactPrices = window.matchMedia('(max-width: 740px)');
  document.querySelectorAll('.price-features').forEach((list) => {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Tính năng trong gói';
    details.className = 'plan-details';
    details.append(summary);
    function updateLayout() {
      if (compactPrices.matches) {
        list.before(details);
        details.append(list);
      } else if (details.isConnected) {
        details.replaceWith(list);
      }
    }
    updateLayout();
    compactPrices.addEventListener('change', updateLayout);
  });

  document.querySelectorAll('[data-lead]').forEach((form) => {
    const fields = form.querySelector('fieldset');
    const status = form.querySelector('[role="status"]');
    const select = form.querySelector('select[name="sector"]');
    const software = form.querySelector('[data-software]');
    const packageSelect = software?.querySelector('select');
    if (select && sector && [...select.options].some(option => option.value === sector)) {
      select.value = sector;
      select.selectedOptions[0].defaultSelected = true;
    }
    if (select && packageSelect) {
      const updatePackage = () => {
        software.hidden = select.value !== 'software';
        packageSelect.disabled = software.hidden;
      };
      updatePackage();
      select.addEventListener('change', updatePackage);
      const requested = params.get('plan');
      if (!software.hidden && requested && [...packageSelect.options].some(option => option.value === requested)) {
        packageSelect.value = requested;
        packageSelect.selectedOptions[0].defaultSelected = true;
      }
      form.addEventListener('reset', () => queueMicrotask(updatePackage));
    }
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!connected || fields.disabled || !form.reportValidity()) return;
      const payload = new FormData(form);
      const kind = form.dataset.kind || (payload.get('sector') === 'software' ? 'quote' : 'consult');
      if (payload.get('package')) payload.set('plan', packageSelect.selectedOptions[0].textContent);
      payload.delete('package');
      payload.set('request', titles[kind] || 'Nhận tư vấn');
      payload.set('source', currentFile);
      if (form.dataset.plan) payload.set('plan', form.dataset.plan);
      if (form.dataset.billing) payload.set('billing', form.dataset.billing);
      fields.disabled = true;
      form.setAttribute('aria-busy', 'true');
      status.textContent = 'Đang gửi yêu cầu…';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: payload,
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(15000)
        });
        if (!response.ok) throw new Error('Submission rejected');
        form.reset();
        status.textContent = 'Đã gửi yêu cầu đến Poppi. Cảm ơn bạn!';
        track('poppi_lead_success', { kind, sector: payload.get('sector') });
      } catch {
        status.textContent = 'Chưa xác nhận được yêu cầu. Vui lòng kiểm tra kết nối và thử lại.';
      } finally {
        fields.disabled = false;
        form.removeAttribute('aria-busy');
        if (form.getClientRects().length) status.scrollIntoView({ block: 'nearest' });
      }
    });
    if (connected) {
      fields.disabled = false;
      status.textContent = '';
    }
  });
});
