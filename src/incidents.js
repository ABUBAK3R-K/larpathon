const issues=[
 ['A build goes missing','The projector laptop lost your build.','Restore a teammate’s backup','A partner can get it back.','partner'],
 ['One mic, two teams','The other team’s mic died just before judging.','Share your demo slot','Someone you helped will stick to the time limit.','favor'],
 ['A surprise live test','The judge wants a live walkthrough with no notes.','Run the full demo','Two clean reviews mean you’re prepared.','reviews'],
 ['A sponsor wants proof','The booth crew questions your feature list.','Bring the sponsor on stage','Helping the crew earlier earns their support.','crew']
]
export function incidentAt(index,history){
 const [title,body,action,clue,need]=issues[index]
 return {title,body,action,clue,points:history[need]?8:-4}
}
