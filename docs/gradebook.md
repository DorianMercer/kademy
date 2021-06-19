# Gradebook

A course grade is the weight-normalised sum of category grades. A category grades each
assignment as `points_awarded / points` minus a flat late penalty, drops the N lowest
and averages the rest. A missing submission counts as zero (dropped first).
