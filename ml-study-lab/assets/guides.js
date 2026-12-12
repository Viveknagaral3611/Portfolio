const academyChapters=[
 ['Start from zero','See what a model learns, how it learns, and how to tell whether it worked.','book'],
 ['Math you can see','Build the language for inputs, changes, and uncertainty.','formula'],
 ['Predict & decide','Fit lines, estimate class probabilities, and make better decisions.','target'],
 ['Inside a neural network','Watch the inputs become a prediction, then follow the gradients back.','network'],
 ['Images, sequences & graphs','See how different architectures decide which inputs to combine.','layers'],
 ['Inference & hidden structure','Use simulation and probability to learn about what you cannot observe.','shuffle'],
 ['Generative models','Compare four ways to learn a distribution and create new examples.','orbit'],
 ['Learning from actions','Connect feedback, future rewards, and policy learning.','pulse']
];
const academyLessons=[];
function academyTopic(title, question, basic, frames, formula, deeper, transfer, checkpoint, lab) {
  const index=academyLessons.length;
  academyLessons.push({id:index+1,chapter:Math.floor(index/4),title,question,basic,frames,formula,deeper,transfer,checkpoint,lab});
}
// Frames pair a visual relationship with a short explanation. Checkpoints store the correct choice first.
