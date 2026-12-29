from pathlib import Path
import zipfile, hashlib, json, re
root=Path(__file__).resolve().parents[1]
out=root/'release'
out.mkdir(exist_ok=True)
plugin=root/'wordpress/tmc-research-portal'
archive=out/'tmc-research-wordpress-2026-12-29.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
    inputs = [plugin/name for name in ('tmc-research-portal.php', 'project-revisions.php', 'portal-template.php', 'README.md', 'seed.json')]
    for file in [*inputs, *sorted((plugin/'build').rglob('*'))]:
        if not file.is_dir():
            z.write(file, 'tmc-research-portal/'+file.relative_to(plugin).as_posix())
with zipfile.ZipFile(archive) as z:
    assert 'tmc-research-portal/tmc-research-portal.php' in z.namelist()
    assert 'tmc-research-portal/build/.vite/manifest.json' in z.namelist()
    seed=json.loads(z.read('tmc-research-portal/seed.json'))
    assert len(seed['projects'])==22 and len(seed['publications'])==68
    prefix='tmc-research-portal/build/'
    manifest=z.read(prefix+'manifest.json')
    assert manifest==z.read(prefix+'.vite/manifest.json')
    entry=json.loads(manifest)['index.html']
    for asset in [entry['file'], *entry['css']]:
        assert z.getinfo(prefix+asset).file_size > 0
    for file in (root/'public').rglob('*'):
        if file.is_file():
            assert z.read(prefix+file.relative_to(root/'public').as_posix())==file.read_bytes()
    rows=[item for p in seed['projects'] for item in [p,*p.get('subProjects',[])]]
    assert len(rows)==78 and all(r.get('titleBm') for r in rows)
    assert all(r.get('descriptionBm') for r in rows if r.get('description'))
    assert all('currentParticipants' not in r and 'samplesCount' not in r for r in rows)
    assert z.testzip() is None
    for name in z.namelist():
        if name.endswith('.js') and '/build/assets/index-' in name:
            bundle=z.read(name).decode()
            assert 'currentParticipants:"Awaiting publication approval"' in bundle
            assert not re.search(r'\b(?:currentParticipants|samplesCount):["\'][^"\']*\d',bundle), 'Operational figures remain in public bundle'
    assert not any('.env' in name or 'node_modules' in name or '.git/' in name for name in z.namelist())
hashes={archive.name:hashlib.sha256(archive.read_bytes()).hexdigest()}
(out/'SHA256SUMS.json').write_text(json.dumps(hashes,indent=2)+'\n')
print('Verified installable ZIP:',archive,'SHA256',hashes[archive.name])
