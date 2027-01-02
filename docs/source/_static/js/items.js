document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.item-menu-marker')) return;

    const items = [
        // Format: id (for sprite), name (optional, for tooltip), href (optional link, falls back to id), heading (optional heading to specifically link to [e.g. '#bottom_of_page'])
        {id: 'injection'},
        {id: 'vial', href: 'injection'},
        {id: 'activated_spine'},
        {id: 'spine'},
        {id: 'ribcage'},
        {id: 'broken_spine'},
        {id: 'compression_table'},
        {id: 'hardening_block'},
        {id: 'raw_iceburst'},
        {id: 'iceburst_ore'},
        {id: 'deepslate_iceburst_ore'},
        {id: 'raw_ultrahard_steel'},
        {id: 'ultrahard_steel_ingot'},
        {id: 'iron_bamboo', name: 'Iron-Weave Bamboo'},
        {id: 'iron_bamboo_leaf', name: 'Iron-Weave Bamboo Leaf'},
        {id: 'packed_iron_bamboo', name: 'Packed Iron-Weave Bamboo'},
        {id: 'iron_bamboo_sword', name: 'Iron-Weave Bamboo Sword'},
        {id: 'iron_bamboo_dagger', name: 'Iron-Weave Bamboo Dagger'},
        {id: 'iron_bamboo_ring', name: 'Iron-Weave Bamboo Ring'},
        {id: 'blade_handle'},
        {id: 'blade'},
        {id: 'apg_handle', name: 'Anti-Personnel Handle'},
        {id: 'ap_shell', name: 'AP Shell'},
        {id: 'iceburst_engine'},
        {id: 'gas_canister'},
        {id: 'prototype_turbine_v1'},
        {id: 'prototype_turbine_v2'},
        {id: 'prototype_turbine_v3'},
        {id: 'turbine_v1'},
        {id: 'turbine_v2'},
        {id: 'turbine_v3'},
        {id: 'blade_sheath'},
        {id: 'blade_sheath_with_canister'},
        {id: 'canister_sheath'},
        {id: 'anti_personnel_sheath', name: 'Anti-Personnel Sheath'},
        {id: 'survey_corps_cloak'},
        {id: 'survey_corps_jacket'},
        {id: 'military_police_cloak'},
        {id: 'military_police_jacket'},
        {id: 'garrison_cloak'},
        {id: 'garrison_jacket'},
        {id: 'cadet_cloak'},
        {id: 'cadet_jacket'},
        {id: 'cloak'},
        {id: 'uniform_jacket'},
        {id: 'uniform_leggings'},
        {id: 'uniform_boots'},
        {id: 'flare_gun'},
        {id: 'flare_cartridge'},
        {id: 'music_disc_youseebiggirl', name: 'Music Disc: YouSeeBIGGIRL/T:T (Hiroyuki Sawano, Gemie)'},
        {id: 'music_disc_splinter_wolf', name: 'Music Disc: Splinter Wolf (Kohta Yamamoto, Benjamin, mpi)'},
        {id: 'music_disc_tkt', name: 'Music Disc: T-KT (Hiroyuki Sawano)'},
        {id: 'music_disc_counter_attack_mankind', name: 'Music Disc: cóunter・attàck-mˈænkάɪnd (Hiroyuki Sawano)'},
        {id: 'music_disc_call_of_silence', name: 'Music Disc: Call of Silence (Hiroyuki Sawano, Gemie)'},
        {id: 'music_disc_bauklotze', name: 'Music Disc: Bauklötze (Hiroyuki Sawano, Mika Kobayashi)'},
        {id: 'painting', name: 'Painting: Devil (Hajime Isayama)'},
        {id: 'painting', name: 'Painting: Dina (Hajime Isayama)'},
        {id: 'painting', name: 'Painting: Beginning (Hajime Isayama)'},
    ]

    console.log('Loading Items menu...');

    for (let item of items) {
        if (!item.name) item.name = prettifyName(item.id);
    }

    const menuWrapper = document.createElement('div');
    menuWrapper.className = 'items-menu-wrapper';
    menuWrapper.style.padding = '15%';

    const menu = document.createElement('div');
    menu.className = 'items-menu';
    menu.style.scale = 3;

    const menuText = document.createElement('p');
    menuText.className = 'items-menu-text';
    menuText.innerHTML = 'Subjects of Ymir'
    menu.appendChild(menuText);

    const menuImage = document.createElement('img');
    menuImage.src = '../_static/images/menu/generic_54.png';

    menu.appendChild(menuImage);
    menuWrapper.appendChild(menu);
    document.querySelector('.item-menu-marker').after(menuWrapper);

    const tooltip = document.createElement('div');
    tooltip.className = 'item-tooltip';
    tooltip.style.opacity = 0;

    menu.onmousemove = (event) => {
        tooltip.style.left = event.clientX + 'px';
        tooltip.style.top = event.clientY + 'px';
    }

    menuWrapper.appendChild(tooltip);

    for (let i = 0; i < items.length; i++) {
        if (items[i].id?.length == 0) continue;
        const item = document.createElement('a');
        item.href = `${items[i].href ?? items[i].id}.html${items[i].heading ?? ''}`;
        item.onmouseenter = (event) => {
            tooltip.style.opacity = 1;
            tooltip.innerHTML = items[i].name;
        }
        item.onmouseleave = (event) => {
            tooltip.style.opacity = 0;
        }

        const sprite = document.createElement('img');
        sprite.className = 'item';
        sprite.id = 'item_' + items[i].id;
        sprite.src = `../_static/images/items/${items[i].id}.png`;
        sprite.height = 16;
        sprite.width = 16;

        let x = 8 + (i % 9) * 18, y = 17 + Math.floor(i / 9) * 18;

        item.style.position = 'absolute';
        item.style.left = `${x}px`;
        item.style.top = `${y}px`;

        item.appendChild(sprite);
        menu.appendChild(item);
    }

    console.log('Loaded Items menu!')
});

function prettifyName(name) {
    let pretty = '';
    name.split('_').forEach(str => {
        pretty = pretty + str.substring(0, 1).toUpperCase() + str.substring(1) + ' ';
    });
    return pretty.substring(0, pretty.length - 1);
}